#!/usr/bin/env python3
"""Initialize demo products for Printland24"""

import json
import uuid
from datetime import datetime, timezone

# Product images from vision expert
product_images = {
    "mugs": [
        "https://images.pexels.com/photos/3493047/pexels-photo-3493047.jpeg",
        "https://images.pexels.com/photos/7763918/pexels-photo-7763918.jpeg"
    ],
    "tshirts": [
        "https://images.unsplash.com/photo-1668062616722-352ec40e5fec",
        "https://images.pexels.com/photos/2294342/pexels-photo-2294342.jpeg"
    ],
    "business_cards": [
        "https://images.unsplash.com/photo-1605098293544-25f4c32344c8",
        "https://images.pexels.com/photos/342943/pexels-photo-342943.jpeg"
    ],
    "packaging": [
        "https://images.unsplash.com/photo-1755606396356-bdd7cd95df75",
        "https://images.pexels.com/photos/4440841/pexels-photo-4440841.jpeg"
    ]
}

def load_categories():
    """Load categories from JSON file"""
    try:
        with open('/app/backend/data/categories.json', 'r', encoding='utf-8') as f:
            return json.load(f)
    except:
        return []

def create_demo_products():
    """Create demo products for each category"""
    categories = load_categories()
    products = []
    
    # Sample products for each category
    demo_products = [
        # Printed Mugs
        {
            "category_slug": "printed-mugs",
            "products": [
                {
                    "name": {
                        "de": "Personalisierte Foto-Tasse",
                        "tr": "Kişiselleştirilmiş Fotoğraf Bardağı",
                        "en": "Personalized Photo Mug",
                        "fr": "Tasse Photo Personnalisée",
                        "la": "Poculum Photographicum Personale"
                    },
                    "description": {
                        "de": "Hochwertige Keramiktasse mit Ihrem persönlichen Foto. Spülmaschinenfest und langlebig.",
                        "tr": "Kişisel fotoğrafınızla yüksek kaliteli seramik bardak. Bulaşık makinesi güvenli ve dayanıklı.",
                        "en": "High-quality ceramic mug with your personal photo. Dishwasher safe and durable.",
                        "fr": "Tasse en céramique de haute qualité avec votre photo personnelle. Résistant au lave-vaisselle et durable.",
                        "la": "Poculum ceramicum altae qualitatis cum photographo personali. Lavandae machinae securum et durabile."
                    },
                    "price": {"USD": 12.99, "EUR": 11.99, "TRY": 389.99},
                    "image_urls": [product_images["mugs"][0]]
                },
                {
                    "name": {
                        "de": "Premium Blumenmuster-Tasse",
                        "tr": "Premium Çiçek Desenli Bardak",
                        "en": "Premium Floral Design Mug",
                        "fr": "Tasse Design Floral Premium",
                        "la": "Poculum Florale Premium"
                    },
                    "description": {
                        "de": "Elegante Tasse mit wunderschönem Blumenmuster. Perfekt für Kaffee und Tee.",
                        "tr": "Güzel çiçek deseniyle zarif bardak. Kahve ve çay için mükemmel.",
                        "en": "Elegant mug with beautiful floral pattern. Perfect for coffee and tea.",
                        "fr": "Tasse élégante avec un beau motif floral. Parfait pour le café et le thé.",
                        "la": "Poculum elegans cum pulchro floris exemplo. Perfectum pro coffeae et tea."
                    },
                    "price": {"USD": 9.99, "EUR": 8.99, "TRY": 299.99},
                    "image_urls": [product_images["mugs"][1]]
                }
            ]
        },
        
        # Printed T-Shirts
        {
            "category_slug": "printed-tshirts",
            "products": [
                {
                    "name": {
                        "de": "Custom Design T-Shirt",
                        "tr": "Özel Tasarım T-Shirt",
                        "en": "Custom Design T-Shirt",
                        "fr": "T-Shirt Design Personnalisé",
                        "la": "Tunica Designo Personali"
                    },
                    "description": {
                        "de": "100% Baumwolle T-Shirt mit Ihrem individuellen Design. Hochwertiger Digitaldruck.",
                        "tr": "%100 pamuk t-shirt ile kendi tasarımınız. Yüksek kaliteli dijital baskı.",
                        "en": "100% cotton t-shirt with your custom design. High-quality digital printing.",
                        "fr": "T-shirt 100% coton avec votre design personnalisé. Impression numérique de haute qualité.",
                        "la": "Tunica 100% gossypium cum designo personali. Impressio digitalis altae qualitatis."
                    },
                    "price": {"USD": 19.99, "EUR": 18.99, "TRY": 649.99},
                    "image_urls": [product_images["tshirts"][0]]
                },
                {
                    "name": {
                        "de": "Premium T-Shirt Kollektion",
                        "tr": "Premium T-Shirt Koleksiyonu",
                        "en": "Premium T-Shirt Collection",
                        "fr": "Collection T-Shirt Premium",
                        "la": "Collectio Tunicae Premium"
                    },
                    "description": {
                        "de": "Hochwertige T-Shirt Kollektion in verschiedenen Farben und Designs verfügbar.",
                        "tr": "Çeşitli renk ve tasarımlarda mevcut yüksek kaliteli t-shirt koleksiyonu.",
                        "en": "High-quality t-shirt collection available in various colors and designs.",
                        "fr": "Collection de t-shirts de haute qualité disponible en plusieurs couleurs et designs.",
                        "la": "Collectio tunicae altae qualitatis in variis coloribus et designis disponibilis."
                    },
                    "price": {"USD": 24.99, "EUR": 22.99, "TRY": 799.99},
                    "image_urls": [product_images["tshirts"][1]]
                }
            ]
        },
        
        # Digital Business Cards
        {
            "category_slug": "digital-business-cards",
            "products": [
                {
                    "name": {
                        "de": "Professionelle Visitenkarten",
                        "tr": "Profesyonel Kartvizitler",
                        "en": "Professional Business Cards",
                        "fr": "Cartes de Visite Professionnelles",
                        "la": "Chartae Negotiales Professionalis"
                    },
                    "description": {
                        "de": "Hochwertige Visitenkarten auf premium Karton. Verschiedene Designs verfügbar.",
                        "tr": "Premium kartonda yüksek kaliteli kartvizitler. Çeşitli tasarımlar mevcut.",
                        "en": "High-quality business cards on premium cardstock. Various designs available.",
                        "fr": "Cartes de visite de haute qualité sur carton premium. Différents designs disponibles.",
                        "la": "Chartae negotiales altae qualitatis in charta premium. Varia designa disponibilia."
                    },
                    "price": {"USD": 49.99, "EUR": 44.99, "TRY": 1599.99},
                    "image_urls": [product_images["business_cards"][0]]
                },
                {
                    "name": {
                        "de": "Design Visitenkarten Set",
                        "tr": "Tasarım Kartvizit Seti",
                        "en": "Design Business Card Set",
                        "fr": "Set de Cartes de Visite Design",
                        "la": "Setus Chartarum Negotialium Design"
                    },
                    "description": {
                        "de": "Kreative Visitenkarten-Sets mit modernen Designs. Perfekt für Unternehmen.",
                        "tr": "Modern tasarımlarla yaratıcı kartvizit setleri. İşletmeler için mükemmel.",
                        "en": "Creative business card sets with modern designs. Perfect for businesses.",
                        "fr": "Sets de cartes de visite créatifs avec des designs modernes. Parfait pour les entreprises.",
                        "la": "Setus chartarum negotialium creativus cum designis modernis. Perfectus pro negotiis."
                    },
                    "price": {"USD": 39.99, "EUR": 35.99, "TRY": 1299.99},
                    "image_urls": [product_images["business_cards"][1]]
                }
            ]
        },
        
        # Packaging Prints
        {
            "category_slug": "packaging-prints",
            "products": [
                {
                    "name": {
                        "de": "Custom Verpackungsboxen",
                        "tr": "Özel Ambalaj Kutuları",
                        "en": "Custom Packaging Boxes",
                        "fr": "Boîtes d'Emballage Personnalisées",
                        "la": "Capsulae Involucri Personales"
                    },
                    "description": {
                        "de": "Maßgeschneiderte Verpackungsboxen für Ihr Produkt. Umweltfreundliche Materialien.",
                        "tr": "Ürününüz için özel tasarım ambalaj kutuları. Çevre dostu malzemeler.",
                        "en": "Custom-designed packaging boxes for your product. Eco-friendly materials.",
                        "fr": "Boîtes d'emballage conçues sur mesure pour votre produit. Matériaux écologiques.",
                        "la": "Capsulae involucri pro producto vestro designatae. Materiae ecologicae."
                    },
                    "price": {"USD": 2.99, "EUR": 2.49, "TRY": 89.99},
                    "image_urls": [product_images["packaging"][0]]
                },
                {
                    "name": {
                        "de": "Verpackungsmaterial Set",
                        "tr": "Ambalaj Malzemeleri Seti",
                        "en": "Packaging Materials Set",
                        "fr": "Set de Matériaux d'Emballage",
                        "la": "Setus Materiarum Involucri"
                    },
                    "description": {
                        "de": "Komplettes Verpackungsmaterial-Set für verschiedene Produktgrößen.",
                        "tr": "Farklı ürün boyutları için eksiksiz ambalaj malzemeleri seti.",
                        "en": "Complete packaging materials set for various product sizes.",
                        "fr": "Set complet de matériaux d'emballage pour diverses tailles de produits.",
                        "la": "Setus completus materiarum involucri pro variis magnitudinibus productorum."
                    },
                    "price": {"USD": 15.99, "EUR": 14.99, "TRY": 499.99},
                    "image_urls": [product_images["packaging"][1]]
                }
            ]
        }
    ]
    
    # Find category IDs and create products
    for demo_category in demo_products:
        # Find category by slug
        category = next((cat for cat in categories if cat["slug"] == demo_category["category_slug"]), None)
        if not category:
            continue
        
        for product_data in demo_category["products"]:
            product = {
                "id": str(uuid.uuid4()),
                "category_id": category["id"],
                "in_stock": True,
                "stock_quantity": 100,
                "created_at": datetime.now(timezone.utc).isoformat(),
                **product_data
            }
            products.append(product)
    
    return products

if __name__ == "__main__":
    # Create demo products
    products = create_demo_products()
    
    # Save to products.json
    import os
    os.makedirs('/app/backend/data', exist_ok=True)
    
    with open('/app/backend/data/products.json', 'w', encoding='utf-8') as f:
        json.dump(products, f, ensure_ascii=False, indent=2)
    
    print(f"✅ Created {len(products)} demo products!")
    
    # Print summary
    categories = load_categories()
    for category in categories:
        category_products = [p for p in products if p['category_id'] == category['id']]
        print(f"📦 {category['name']['en']}: {len(category_products)} products")