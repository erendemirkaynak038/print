from fastapi import FastAPI, HTTPException, Depends, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
import json
import os
import uuid
from datetime import datetime, timezone
import hashlib
import secrets

app = FastAPI(title="Printland24 E-Commerce API")

# CORS setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Security
security = HTTPBearer(auto_error=False)

# Data storage paths
DATA_DIR = "/app/backend/data"
USERS_FILE = f"{DATA_DIR}/users.json"
PRODUCTS_FILE = f"{DATA_DIR}/products.json"
ORDERS_FILE = f"{DATA_DIR}/orders.json"
CATEGORIES_FILE = f"{DATA_DIR}/categories.json"

# Ensure data directory exists
os.makedirs(DATA_DIR, exist_ok=True)

# Initialize JSON files if they don't exist
def init_json_file(filepath, default_data):
    if not os.path.exists(filepath):
        with open(filepath, 'w', encoding='utf-8') as f:
            json.dump(default_data, f, ensure_ascii=False, indent=2)

# Models
class User(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: str
    password_hash: str
    full_name: str
    phone: Optional[str] = None
    address: Optional[str] = None
    is_admin: bool = False
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class UserRegister(BaseModel):
    email: str
    password: str
    full_name: str
    phone: Optional[str] = None
    address: Optional[str] = None

class UserLogin(BaseModel):
    email: str
    password: str

class Category(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: Dict[str, str]  # Multi-language names
    slug: str
    image_url: Optional[str] = None

class Product(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: Dict[str, str]  # Multi-language names
    description: Dict[str, str]  # Multi-language descriptions
    category_id: str
    price: Dict[str, float]  # Multi-currency prices
    image_urls: List[str] = []
    in_stock: bool = True
    stock_quantity: int = 0
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class CartItem(BaseModel):
    product_id: str
    quantity: int
    currency: str

class Order(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: Optional[str] = None  # Will be set by backend from authenticated user
    items: List[CartItem]
    total_amount: float
    currency: str
    status: str = "pending"
    shipping_address: str
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

# Helper functions
def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()

def load_json(filepath):
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            return json.load(f)
    except (FileNotFoundError, json.JSONDecodeError):
        return []

def save_json(filepath, data):
    with open(filepath, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    if not credentials:
        return None
    
    # Simple token validation (in production, use JWT)
    users = load_json(USERS_FILE)
    for user in users:
        if user.get('token') == credentials.credentials:
            return user
    return None

# Initialize default data
def init_default_data():
    # Categories
    categories = [
        {
            "id": str(uuid.uuid4()),
            "name": {
                "de": "Bedruckte Tassen",
                "tr": "Baskılı Bardaklar", 
                "en": "Printed Mugs",
                "fr": "Tasses Imprimées",
                "la": "Poculum Impressum"
            },
            "slug": "printed-mugs",
            "image_url": "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a"
        },
        {
            "id": str(uuid.uuid4()),
            "name": {
                "de": "Bedruckte T-Shirts",
                "tr": "Baskılı T-Shirtler",
                "en": "Printed T-Shirts", 
                "fr": "T-Shirts Imprimés",
                "la": "Tunica Impressa"
            },
            "slug": "printed-tshirts",
            "image_url": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
        },
        {
            "id": str(uuid.uuid4()),
            "name": {
                "de": "Digitale Visitenkarten",
                "tr": "Dijital Kartvizitler",
                "en": "Digital Business Cards",
                "fr": "Cartes de Visite Numériques", 
                "la": "Charta Negotialis Digitalis"
            },
            "slug": "digital-business-cards",
            "image_url": "https://images.unsplash.com/photo-1589330694653-ded6df03f754"
        },
        {
            "id": str(uuid.uuid4()),
            "name": {
                "de": "Verpackungsdrucke",
                "tr": "Ambalaj Baskıları",
                "en": "Packaging Prints",
                "fr": "Impressions d'Emballage",
                "la": "Impressio Involucri"
            },
            "slug": "packaging-prints", 
            "image_url": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62"
        }
    ]
    
    init_json_file(CATEGORIES_FILE, categories)
    init_json_file(USERS_FILE, [])
    init_json_file(PRODUCTS_FILE, [])
    init_json_file(ORDERS_FILE, [])

# Initialize data on startup
init_default_data()

# API Routes

@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "service": "Printland24 API"}

# Auth routes
@app.post("/api/auth/register")
async def register(user_data: UserRegister):
    users = load_json(USERS_FILE)
    
    # Check if email exists
    if any(u['email'] == user_data.email for u in users):
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create user
    user = User(
        email=user_data.email,
        password_hash=hash_password(user_data.password),
        full_name=user_data.full_name,
        phone=user_data.phone,
        address=user_data.address
    )
    
    user_dict = user.dict()
    user_dict['token'] = secrets.token_urlsafe(32)
    users.append(user_dict)
    save_json(USERS_FILE, users)
    
    return {"message": "User registered successfully", "token": user_dict['token']}

@app.post("/api/auth/login")
async def login(login_data: UserLogin):
    users = load_json(USERS_FILE)
    
    for user in users:
        if (user['email'] == login_data.email and 
            user['password_hash'] == hash_password(login_data.password)):
            
            # Generate new token
            user['token'] = secrets.token_urlsafe(32)
            save_json(USERS_FILE, users)
            
            return {
                "token": user['token'],
                "user": {
                    "id": user['id'],
                    "email": user['email'], 
                    "full_name": user['full_name'],
                    "is_admin": user.get('is_admin', False)
                }
            }
    
    raise HTTPException(status_code=401, detail="Invalid credentials")

# Categories
@app.get("/api/categories")
async def get_categories():
    return load_json(CATEGORIES_FILE)

# Products
@app.get("/api/products")
async def get_products(category_id: Optional[str] = None):
    products = load_json(PRODUCTS_FILE)
    if category_id:
        products = [p for p in products if p.get('category_id') == category_id]
    return products

@app.get("/api/products/{product_id}")
async def get_product(product_id: str):
    products = load_json(PRODUCTS_FILE)
    product = next((p for p in products if p['id'] == product_id), None)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product

# Admin routes
@app.post("/api/admin/products")
async def create_product(product: Product, current_user: dict = Depends(get_current_user)):
    if not current_user or not current_user.get('is_admin'):
        raise HTTPException(status_code=403, detail="Admin access required")
    
    products = load_json(PRODUCTS_FILE)
    product_dict = product.dict()
    products.append(product_dict)
    save_json(PRODUCTS_FILE, products)
    
    return {"message": "Product created successfully", "product": product_dict}

@app.get("/api/admin/orders")
async def get_orders(current_user: dict = Depends(get_current_user)):
    if not current_user or not current_user.get('is_admin'):
        raise HTTPException(status_code=403, detail="Admin access required")
    
    return load_json(ORDERS_FILE)

# Orders
@app.post("/api/orders")
async def create_order(order: Order, current_user: dict = Depends(get_current_user)):
    if not current_user:
        raise HTTPException(status_code=401, detail="Authentication required")
    
    orders = load_json(ORDERS_FILE)
    order_dict = order.dict()
    order_dict['user_id'] = current_user['id']
    orders.append(order_dict)
    save_json(ORDERS_FILE, orders)
    
    return {"message": "Order created successfully", "order": order_dict}

# Currency and language support
@app.get("/api/currencies")
async def get_currencies():
    return {
        "USD": {"symbol": "$", "name": "US Dollar"},
        "EUR": {"symbol": "€", "name": "Euro"}, 
        "TRY": {"symbol": "₺", "name": "Turkish Lira"}
    }

@app.get("/api/languages")
async def get_languages():
    return {
        "de": "Deutsch",
        "tr": "Türkçe", 
        "en": "English",
        "fr": "Français",
        "la": "Latina"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)