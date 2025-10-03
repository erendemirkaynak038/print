#!/usr/bin/env python3
"""
Printland24 E-Commerce Backend API Test Suite
Tests all backend functionality including multi-language, multi-currency, authentication, and admin features.
"""

import requests
import json
import sys
from typing import Dict, Any, Optional

# Configuration
BASE_URL = "https://printland-admin.preview.emergentagent.com/api"
ADMIN_EMAIL = "admin@printland24.com"
ADMIN_PASSWORD = "admin123"

class BackendTester:
    def __init__(self):
        self.admin_token = None
        self.user_token = None
        self.test_user_email = "testuser@printland24.com"
        self.test_user_password = "testpass123"
        self.results = {
            "passed": 0,
            "failed": 0,
            "errors": []
        }
        
    def log_result(self, test_name: str, success: bool, message: str = ""):
        """Log test result"""
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status}: {test_name}")
        if message:
            print(f"   {message}")
        
        if success:
            self.results["passed"] += 1
        else:
            self.results["failed"] += 1
            self.results["errors"].append(f"{test_name}: {message}")
    
    def make_request(self, method: str, endpoint: str, data: Dict = None, headers: Dict = None) -> tuple:
        """Make HTTP request and return (success, response_data, status_code)"""
        try:
            url = f"{BASE_URL}{endpoint}"
            default_headers = {"Content-Type": "application/json"}
            if headers:
                default_headers.update(headers)
            
            if method.upper() == "GET":
                response = requests.get(url, headers=default_headers)
            elif method.upper() == "POST":
                response = requests.post(url, json=data, headers=default_headers)
            else:
                return False, f"Unsupported method: {method}", 0
            
            try:
                response_data = response.json()
            except:
                response_data = response.text
            
            return response.status_code < 400, response_data, response.status_code
            
        except Exception as e:
            return False, str(e), 0
    
    def test_health_check(self):
        """Test basic health endpoint"""
        success, data, status = self.make_request("GET", "/health")
        
        if success and isinstance(data, dict) and data.get("status") == "healthy":
            self.log_result("Health Check", True, "API is healthy")
        else:
            self.log_result("Health Check", False, f"Health check failed: {data}")
    
    def test_admin_login(self):
        """Test admin user login"""
        login_data = {
            "email": ADMIN_EMAIL,
            "password": ADMIN_PASSWORD
        }
        
        success, data, status = self.make_request("POST", "/auth/login", login_data)
        
        if success and isinstance(data, dict) and "token" in data:
            self.admin_token = data["token"]
            user_info = data.get("user", {})
            if user_info.get("is_admin"):
                self.log_result("Admin Login", True, f"Admin logged in successfully")
            else:
                self.log_result("Admin Login", False, "User is not admin")
        else:
            self.log_result("Admin Login", False, f"Login failed: {data}")
    
    def test_user_registration(self):
        """Test regular user registration"""
        register_data = {
            "email": self.test_user_email,
            "password": self.test_user_password,
            "full_name": "Test User",
            "phone": "+49 987 654 321",
            "address": "Munich, Germany"
        }
        
        success, data, status = self.make_request("POST", "/auth/register", register_data)
        
        if success and isinstance(data, dict) and "token" in data:
            self.user_token = data["token"]
            self.log_result("User Registration", True, "User registered successfully")
        elif status == 400 and "already registered" in str(data):
            # User already exists, try to login instead
            self.log_result("User Registration", True, "User already exists (expected in repeated tests)")
        else:
            self.log_result("User Registration", False, f"Registration failed: {data}")
    
    def test_user_login(self):
        """Test regular user login"""
        login_data = {
            "email": self.test_user_email,
            "password": self.test_user_password
        }
        
        success, data, status = self.make_request("POST", "/auth/login", login_data)
        
        if success and isinstance(data, dict) and "token" in data:
            self.user_token = data["token"]  # Set the user token
            user_info = data.get("user", {})
            if not user_info.get("is_admin", True):  # Should not be admin
                self.log_result("User Login", True, "Regular user logged in successfully")
            else:
                self.log_result("User Login", False, "User should not be admin")
        else:
            self.log_result("User Login", False, f"Login failed: {data}")
    
    def test_categories_multilanguage(self):
        """Test categories endpoint with multi-language support"""
        success, data, status = self.make_request("GET", "/categories")
        
        if success and isinstance(data, list) and len(data) == 4:
            # Check if categories have multi-language names
            category = data[0]
            required_languages = ["de", "tr", "en", "fr", "la"]
            
            if "name" in category and isinstance(category["name"], dict):
                has_all_languages = all(lang in category["name"] for lang in required_languages)
                if has_all_languages:
                    self.log_result("Categories Multi-language", True, f"Found {len(data)} categories with all 5 languages")
                else:
                    missing = [lang for lang in required_languages if lang not in category["name"]]
                    self.log_result("Categories Multi-language", False, f"Missing languages: {missing}")
            else:
                self.log_result("Categories Multi-language", False, "Categories don't have multi-language names")
        else:
            self.log_result("Categories Multi-language", False, f"Expected 4 categories, got: {data}")
    
    def test_products_multilanguage_multicurrency(self):
        """Test products endpoint with multi-language and multi-currency support"""
        success, data, status = self.make_request("GET", "/products")
        
        if success and isinstance(data, list) and len(data) >= 8:
            # Check first product for multi-language and multi-currency
            product = data[0]
            required_languages = ["de", "tr", "en", "fr", "la"]
            required_currencies = ["USD", "EUR", "TRY"]
            
            # Check multi-language names and descriptions
            name_check = ("name" in product and isinstance(product["name"], dict) and 
                         all(lang in product["name"] for lang in required_languages))
            
            desc_check = ("description" in product and isinstance(product["description"], dict) and 
                         all(lang in product["description"] for lang in required_languages))
            
            # Check multi-currency pricing
            price_check = ("price" in product and isinstance(product["price"], dict) and 
                          all(curr in product["price"] for curr in required_currencies))
            
            if name_check and desc_check and price_check:
                self.log_result("Products Multi-language/Currency", True, f"Found {len(data)} products with full multi-language and multi-currency support")
            else:
                issues = []
                if not name_check: issues.append("names")
                if not desc_check: issues.append("descriptions")
                if not price_check: issues.append("prices")
                self.log_result("Products Multi-language/Currency", False, f"Issues with: {', '.join(issues)}")
        else:
            self.log_result("Products Multi-language/Currency", False, f"Expected at least 8 products, got: {len(data) if isinstance(data, list) else data}")
    
    def test_products_by_category(self):
        """Test products filtering by category"""
        # First get categories to get a category ID
        success, categories, status = self.make_request("GET", "/categories")
        
        if success and categories:
            category_id = categories[0]["id"]
            success, data, status = self.make_request("GET", f"/products?category_id={category_id}")
            
            if success and isinstance(data, list):
                # Verify all products belong to the requested category
                all_match = all(product.get("category_id") == category_id for product in data)
                if all_match and len(data) > 0:
                    self.log_result("Products by Category", True, f"Found {len(data)} products for category")
                else:
                    self.log_result("Products by Category", False, "Category filtering not working correctly")
            else:
                self.log_result("Products by Category", False, f"Failed to get products by category: {data}")
        else:
            self.log_result("Products by Category", False, "Could not get categories for testing")
    
    def test_single_product(self):
        """Test single product endpoint"""
        # First get products to get a product ID
        success, products, status = self.make_request("GET", "/products")
        
        if success and products:
            product_id = products[0]["id"]
            success, data, status = self.make_request("GET", f"/products/{product_id}")
            
            if success and isinstance(data, dict) and data.get("id") == product_id:
                self.log_result("Single Product", True, "Product retrieved successfully")
            else:
                self.log_result("Single Product", False, f"Failed to get single product: {data}")
        else:
            self.log_result("Single Product", False, "Could not get products for testing")
    
    def test_currencies_endpoint(self):
        """Test currencies endpoint"""
        success, data, status = self.make_request("GET", "/currencies")
        
        expected_currencies = ["USD", "EUR", "TRY"]
        if success and isinstance(data, dict):
            has_all = all(curr in data for curr in expected_currencies)
            if has_all:
                self.log_result("Currencies Endpoint", True, "All currencies available")
            else:
                missing = [curr for curr in expected_currencies if curr not in data]
                self.log_result("Currencies Endpoint", False, f"Missing currencies: {missing}")
        else:
            self.log_result("Currencies Endpoint", False, f"Failed to get currencies: {data}")
    
    def test_languages_endpoint(self):
        """Test languages endpoint"""
        success, data, status = self.make_request("GET", "/languages")
        
        expected_languages = ["de", "tr", "en", "fr", "la"]
        if success and isinstance(data, dict):
            has_all = all(lang in data for lang in expected_languages)
            if has_all:
                self.log_result("Languages Endpoint", True, "All languages available")
            else:
                missing = [lang for lang in expected_languages if lang not in data]
                self.log_result("Languages Endpoint", False, f"Missing languages: {missing}")
        else:
            self.log_result("Languages Endpoint", False, f"Failed to get languages: {data}")
    
    def test_order_creation(self):
        """Test order creation with authentication"""
        if not self.user_token:
            self.log_result("Order Creation", False, "No user token available")
            return
        
        # Get a product for the order
        success, products, status = self.make_request("GET", "/products")
        if not success or not products:
            self.log_result("Order Creation", False, "Could not get products for order")
            return
        
        product = products[0]
        order_data = {
            "items": [
                {
                    "product_id": product["id"],
                    "quantity": 2,
                    "currency": "EUR"
                }
            ],
            "total_amount": 23.98,
            "currency": "EUR",
            "shipping_address": "Test Address, Munich, Germany"
        }
        
        headers = {"Authorization": f"Bearer {self.user_token}"}
        success, data, status = self.make_request("POST", "/orders", order_data, headers)
        
        if success and isinstance(data, dict) and "order" in data:
            self.log_result("Order Creation", True, "Order created successfully")
        else:
            self.log_result("Order Creation", False, f"Order creation failed: {data}")
    
    def test_admin_product_creation(self):
        """Test admin product creation"""
        if not self.admin_token:
            self.log_result("Admin Product Creation", False, "No admin token available")
            return
        
        # Get a category ID
        success, categories, status = self.make_request("GET", "/categories")
        if not success or not categories:
            self.log_result("Admin Product Creation", False, "Could not get categories")
            return
        
        category_id = categories[0]["id"]
        product_data = {
            "name": {
                "de": "Test Produkt",
                "tr": "Test Ürünü",
                "en": "Test Product",
                "fr": "Produit Test",
                "la": "Productum Test"
            },
            "description": {
                "de": "Ein Test Produkt",
                "tr": "Bir test ürünü",
                "en": "A test product",
                "fr": "Un produit test",
                "la": "Productum test"
            },
            "category_id": category_id,
            "price": {
                "USD": 29.99,
                "EUR": 26.99,
                "TRY": 899.99
            },
            "image_urls": ["https://example.com/test.jpg"],
            "in_stock": True,
            "stock_quantity": 50
        }
        
        headers = {"Authorization": f"Bearer {self.admin_token}"}
        success, data, status = self.make_request("POST", "/admin/products", product_data, headers)
        
        if success and isinstance(data, dict) and "product" in data:
            self.log_result("Admin Product Creation", True, "Admin created product successfully")
        else:
            self.log_result("Admin Product Creation", False, f"Admin product creation failed: {data}")
    
    def test_admin_orders_access(self):
        """Test admin access to orders"""
        if not self.admin_token:
            self.log_result("Admin Orders Access", False, "No admin token available")
            return
        
        headers = {"Authorization": f"Bearer {self.admin_token}"}
        success, data, status = self.make_request("GET", "/admin/orders", headers=headers)
        
        if success and isinstance(data, list):
            self.log_result("Admin Orders Access", True, f"Admin accessed {len(data)} orders")
        else:
            self.log_result("Admin Orders Access", False, f"Admin orders access failed: {data}")
    
    def test_unauthorized_admin_access(self):
        """Test that regular users cannot access admin endpoints"""
        if not self.user_token:
            self.log_result("Unauthorized Admin Access", False, "No user token available")
            return
        
        headers = {"Authorization": f"Bearer {self.user_token}"}
        success, data, status = self.make_request("GET", "/admin/orders", headers=headers)
        
        # Should fail with 403
        if not success and status == 403:
            self.log_result("Unauthorized Admin Access", True, "Regular user correctly denied admin access")
        else:
            self.log_result("Unauthorized Admin Access", False, f"Regular user should not have admin access: {data}")
    
    def run_all_tests(self):
        """Run all backend tests"""
        print("🚀 Starting Printland24 Backend API Tests")
        print("=" * 50)
        
        # Basic functionality
        self.test_health_check()
        
        # Authentication tests
        self.test_admin_login()
        self.test_user_registration()
        self.test_user_login()
        
        # Multi-language and multi-currency tests
        self.test_categories_multilanguage()
        self.test_products_multilanguage_multicurrency()
        self.test_products_by_category()
        self.test_single_product()
        self.test_currencies_endpoint()
        self.test_languages_endpoint()
        
        # Order processing
        self.test_order_creation()
        
        # Admin functionality
        self.test_admin_product_creation()
        self.test_admin_orders_access()
        self.test_unauthorized_admin_access()
        
        # Summary
        print("\n" + "=" * 50)
        print("📊 TEST SUMMARY")
        print("=" * 50)
        print(f"✅ Passed: {self.results['passed']}")
        print(f"❌ Failed: {self.results['failed']}")
        print(f"📈 Success Rate: {(self.results['passed'] / (self.results['passed'] + self.results['failed']) * 100):.1f}%")
        
        if self.results['errors']:
            print("\n🔍 FAILED TESTS:")
            for error in self.results['errors']:
                print(f"   • {error}")
        
        return self.results['failed'] == 0

if __name__ == "__main__":
    tester = BackendTester()
    success = tester.run_all_tests()
    sys.exit(0 if success else 1)