import React, { useState, useEffect, createContext, useContext } from 'react';
import './App.css';

// Context for global state
const AppContext = createContext();

// Language translations
const translations = {
  de: {
    // Header
    'company.name': 'Printland24',
    'nav.home': 'Startseite',
    'nav.products': 'Produkte',
    'nav.cart': 'Warenkorb',
    'nav.login': 'Anmelden',
    'nav.register': 'Registrieren',
    'nav.admin': 'Admin',
    'nav.logout': 'Abmelden',
    
    // Hero section
    'hero.title': 'Professionelle Drucklösungen für Ihr Unternehmen',
    'hero.subtitle': 'Hochwertige Druckprodukte - Tassen, T-Shirts, Visitenkarten und Verpackungen',
    'hero.cta': 'Jetzt einkaufen',
    
    // Products
    'products.title': 'Unsere Produkte',
    'products.viewAll': 'Alle anzeigen',
    'products.addToCart': 'In den Warenkorb',
    'products.outOfStock': 'Nicht verfügbar',
    
    // Cart
    'cart.title': 'Warenkorb',
    'cart.empty': 'Ihr Warenkorb ist leer',
    'cart.total': 'Gesamt',
    'cart.checkout': 'Zur Kasse',
    'cart.remove': 'Entfernen',
    
    // Auth
    'auth.email': 'E-Mail',
    'auth.password': 'Passwort',
    'auth.fullName': 'Vollständiger Name',
    'auth.phone': 'Telefon',
    'auth.address': 'Adresse',
    'auth.login': 'Anmelden',
    'auth.register': 'Registrieren',
    'auth.loginTitle': 'Bei Ihrem Konto anmelden',
    'auth.registerTitle': 'Neues Konto erstellen',
    
    // Order
    'order.success': 'Bestellung erfolgreich aufgegeben!',
    'order.shipping': 'Lieferadresse',
    'order.placeOrder': 'Bestellung aufgeben',
    
    // Footer
    'footer.contact': 'Kontakt',
    'footer.about': 'Über uns',
    'footer.privacy': 'Datenschutz',
    'footer.terms': 'AGB'
  },
  
  tr: {
    // Header
    'company.name': 'Printland24',
    'nav.home': 'Ana Sayfa',
    'nav.products': 'Ürünler',
    'nav.cart': 'Sepet',
    'nav.login': 'Giriş Yap',
    'nav.register': 'Kayıt Ol',
    'nav.admin': 'Admin',
    'nav.logout': 'Çıkış Yap',
    
    // Hero section
    'hero.title': 'İşletmeniz için Profesyonel Baskı Çözümleri',
    'hero.subtitle': 'Kaliteli baskı ürünleri - Bardaklar, T-Shirtler, Kartvizitler ve Ambalajlar',
    'hero.cta': 'Şimdi Alışveriş Yap',
    
    // Products
    'products.title': 'Ürünlerimiz',
    'products.viewAll': 'Tümünü Gör',
    'products.addToCart': 'Sepete Ekle',
    'products.outOfStock': 'Stokta Yok',
    
    // Cart
    'cart.title': 'Sepet',
    'cart.empty': 'Sepetiniz boş',
    'cart.total': 'Toplam',
    'cart.checkout': 'Ödemeye Geç',
    'cart.remove': 'Kaldır',
    
    // Auth
    'auth.email': 'E-posta',
    'auth.password': 'Şifre',
    'auth.fullName': 'Ad Soyad',
    'auth.phone': 'Telefon',
    'auth.address': 'Adres',
    'auth.login': 'Giriş Yap',
    'auth.register': 'Kayıt Ol',
    'auth.loginTitle': 'Hesabınıza Giriş Yapın',
    'auth.registerTitle': 'Yeni Hesap Oluştur',
    
    // Order
    'order.success': 'Sipariş başarıyla oluşturuldu!',
    'order.shipping': 'Teslimat Adresi',
    'order.placeOrder': 'Sipariş Ver',
    
    // Footer
    'footer.contact': 'İletişim',
    'footer.about': 'Hakkımızda',
    'footer.privacy': 'Gizlilik',
    'footer.terms': 'Şartlar'
  },
  
  en: {
    // Header
    'company.name': 'Printland24',
    'nav.home': 'Home',
    'nav.products': 'Products',
    'nav.cart': 'Cart',
    'nav.login': 'Login',
    'nav.register': 'Register',
    'nav.admin': 'Admin',
    'nav.logout': 'Logout',
    
    // Hero section
    'hero.title': 'Professional Printing Solutions for Your Business',
    'hero.subtitle': 'High-quality print products - Mugs, T-Shirts, Business Cards and Packaging',
    'hero.cta': 'Shop Now',
    
    // Products
    'products.title': 'Our Products',
    'products.viewAll': 'View All',
    'products.addToCart': 'Add to Cart',
    'products.outOfStock': 'Out of Stock',
    
    // Cart
    'cart.title': 'Shopping Cart',
    'cart.empty': 'Your cart is empty',
    'cart.total': 'Total',
    'cart.checkout': 'Checkout',
    'cart.remove': 'Remove',
    
    // Auth
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.fullName': 'Full Name',
    'auth.phone': 'Phone',
    'auth.address': 'Address',
    'auth.login': 'Login',
    'auth.register': 'Register',
    'auth.loginTitle': 'Sign In to Your Account',
    'auth.registerTitle': 'Create New Account',
    
    // Order
    'order.success': 'Order placed successfully!',
    'order.shipping': 'Shipping Address',
    'order.placeOrder': 'Place Order',
    
    // Footer
    'footer.contact': 'Contact',
    'footer.about': 'About Us',
    'footer.privacy': 'Privacy',
    'footer.terms': 'Terms'
  },
  
  fr: {
    // Header
    'company.name': 'Printland24',
    'nav.home': 'Accueil',
    'nav.products': 'Produits',
    'nav.cart': 'Panier',
    'nav.login': 'Connexion',
    'nav.register': 'S\'inscrire',
    'nav.admin': 'Admin',
    'nav.logout': 'Déconnexion',
    
    // Hero section
    'hero.title': 'Solutions d\'Impression Professionnelles pour Votre Entreprise',
    'hero.subtitle': 'Produits d\'impression de haute qualité - Tasses, T-Shirts, Cartes de visite et Emballages',
    'hero.cta': 'Acheter Maintenant',
    
    // Products
    'products.title': 'Nos Produits',
    'products.viewAll': 'Voir Tout',
    'products.addToCart': 'Ajouter au Panier',
    'products.outOfStock': 'Rupture de Stock',
    
    // Cart
    'cart.title': 'Panier',
    'cart.empty': 'Votre panier est vide',
    'cart.total': 'Total',
    'cart.checkout': 'Commander',
    'cart.remove': 'Retirer',
    
    // Auth
    'auth.email': 'Email',
    'auth.password': 'Mot de Passe',
    'auth.fullName': 'Nom Complet',
    'auth.phone': 'Téléphone',
    'auth.address': 'Adresse',
    'auth.login': 'Connexion',
    'auth.register': 'S\'inscrire',
    'auth.loginTitle': 'Connectez-vous à Votre Compte',
    'auth.registerTitle': 'Créer un Nouveau Compte',
    
    // Order
    'order.success': 'Commande passée avec succès!',
    'order.shipping': 'Adresse de Livraison',
    'order.placeOrder': 'Passer la Commande',
    
    // Footer
    'footer.contact': 'Contact',
    'footer.about': 'À Propos',
    'footer.privacy': 'Confidentialité',
    'footer.terms': 'Conditions'
  },
  
  la: {
    // Header
    'company.name': 'Printland24',
    'nav.home': 'Domus',
    'nav.products': 'Producta',
    'nav.cart': 'Corbis',
    'nav.login': 'Ingressus',
    'nav.register': 'Registrare',
    'nav.admin': 'Administrator',
    'nav.logout': 'Exire',
    
    // Hero section
    'hero.title': 'Solutiones Impressionis Professionalis pro Negotio Vestro',
    'hero.subtitle': 'Producta impressionis altae qualitatis - Pocula, Tunicae, Chartae Negotiales et Involucra',
    'hero.cta': 'Nunc Emere',
    
    // Products
    'products.title': 'Producta Nostra',
    'products.viewAll': 'Videre Omnia',
    'products.addToCart': 'Addere ad Corbem',
    'products.outOfStock': 'Ex Copia',
    
    // Cart
    'cart.title': 'Corbis Emptionis',
    'cart.empty': 'Corbis vester vacuus est',
    'cart.total': 'Summa',
    'cart.checkout': 'Solutio',
    'cart.remove': 'Removere',
    
    // Auth
    'auth.email': 'Epistula Electronica',
    'auth.password': 'Tessera',
    'auth.fullName': 'Nomen Plenum',
    'auth.phone': 'Telephonium',
    'auth.address': 'Inscriptio',
    'auth.login': 'Ingressus',
    'auth.register': 'Registrare',
    'auth.loginTitle': 'Ingredere in Rationem Tuam',
    'auth.registerTitle': 'Creare Rationem Novam',
    
    // Order
    'order.success': 'Ordo feliciter positus!',
    'order.shipping': 'Inscriptio Missionis',
    'order.placeOrder': 'Ponere Ordinem',
    
    // Footer
    'footer.contact': 'Contactus',
    'footer.about': 'De Nobis',
    'footer.privacy': 'Privacitas',
    'footer.terms': 'Conditiones'
  }
};

// Currency symbols
const currencies = {
  USD: { symbol: '$', name: 'US Dollar' },
  EUR: { symbol: '€', name: 'Euro' },
  TRY: { symbol: '₺', name: 'Turkish Lira' }
};

function App() {
  // Global state
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [language, setLanguage] = useState('de'); // Default German
  const [currency, setCurrency] = useState('EUR'); // Default Euro
  const [currentPage, setCurrentPage] = useState('home');
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  // Helper function to get translations
  const t = (key) => {
    return translations[language]?.[key] || key;
  };

  // API base URL
  const API_BASE = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

  // Load initial data
  useEffect(() => {
    loadCategories();
    loadProducts();
    
    // Load user from localStorage
    const savedUser = localStorage.getItem('printland24_user');
    const savedToken = localStorage.getItem('printland24_token');
    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
    }
    
    // Load cart from localStorage
    const savedCart = localStorage.getItem('printland24_cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('printland24_cart', JSON.stringify(cart));
  }, [cart]);

  // API functions
  const loadCategories = async () => {
    try {
      const response = await fetch(`${API_BASE}/api/categories`);
      const data = await response.json();
      setCategories(data);
    } catch (error) {
      console.error('Failed to load categories:', error);
    }
  };

  const loadProducts = async () => {
    try {
      const response = await fetch(`${API_BASE}/api/products`);
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error('Failed to load products:', error);
    }
  };

  // Authentication
  const login = async (email, password) => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
        localStorage.setItem('printland24_user', JSON.stringify(data.user));
        localStorage.setItem('printland24_token', data.token);
        setCurrentPage('home');
        return { success: true };
      } else {
        const error = await response.json();
        return { success: false, error: error.detail };
      }
    } catch (error) {
      return { success: false, error: 'Network error' };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      
      if (response.ok) {
        const data = await response.json();
        // Auto-login after registration
        return await login(userData.email, userData.password);
      } else {
        const error = await response.json();
        return { success: false, error: error.detail };
      }
    } catch (error) {
      return { success: false, error: 'Network error' };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('printland24_user');
    localStorage.removeItem('printland24_token');
    setCurrentPage('home');
  };

  // Cart functions
  const addToCart = (productId, quantity = 1) => {
    const existingItem = cart.find(item => item.productId === productId && item.currency === currency);
    
    if (existingItem) {
      setCart(cart.map(item => 
        item.productId === productId && item.currency === currency
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
    } else {
      setCart([...cart, { productId, quantity, currency }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.productId !== productId));
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(cart.map(item => 
        item.productId === productId ? { ...item, quantity } : item
      ));
    }
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      const product = products.find(p => p.id === item.productId);
      if (product && product.price[currency]) {
        return total + (product.price[currency] * item.quantity);
      }
      return total;
    }, 0).toFixed(2);
  };

  // Mock checkout
  const checkout = async (shippingAddress) => {
    if (!user) return { success: false, error: 'Please login first' };
    
    try {
      setLoading(true);
      
      // Mock order creation
      const orderData = {
        items: cart,
        total_amount: parseFloat(getCartTotal()),
        currency: currency,
        shipping_address: shippingAddress
      };
      
      const token = localStorage.getItem('printland24_token');
      const response = await fetch(`${API_BASE}/api/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(orderData)
      });
      
      if (response.ok) {
        setCart([]); // Clear cart
        return { success: true };
      } else {
        const error = await response.json();
        return { success: false, error: error.detail };
      }
    } catch (error) {
      return { success: false, error: 'Network error' };
    } finally {
      setLoading(false);
    }
  };

  // Context value
  const contextValue = {
    user, setUser, cart, setCart, language, setLanguage, currency, setCurrency,
    currentPage, setCurrentPage, categories, products, loading, setLoading,
    t, currencies, API_BASE, login, register, logout, addToCart, removeFromCart,
    updateCartQuantity, getCartTotal, checkout
  };

  return (
    <AppContext.Provider value={contextValue}>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main>
          {currentPage === 'home' && <HomePage />}
          {currentPage === 'products' && <ProductsPage />}
          {currentPage === 'cart' && <CartPage />}
          {currentPage === 'login' && <LoginPage />}
          {currentPage === 'register' && <RegisterPage />}
          {currentPage === 'admin' && <AdminPage />}
        </main>
        <Footer />
      </div>
    </AppContext.Provider>
  );
}

// Header Component
const Header = () => {
  const { user, cart, language, setLanguage, currency, setCurrency, currentPage, setCurrentPage, t, currencies, logout } = useContext(AppContext);

  return (
    <header className="bg-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div 
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => setCurrentPage('home')}
          >
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">P24</span>
            </div>
            <span className="text-2xl font-bold text-gray-800">{t('company.name')}</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <button 
              onClick={() => setCurrentPage('home')}
              className={`${currentPage === 'home' ? 'text-blue-600' : 'text-gray-600'} hover:text-blue-600 transition-colors`}
            >
              {t('nav.home')}
            </button>
            <button 
              onClick={() => setCurrentPage('products')}
              className={`${currentPage === 'products' ? 'text-blue-600' : 'text-gray-600'} hover:text-blue-600 transition-colors`}
            >
              {t('nav.products')}
            </button>
          </nav>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            {/* Language selector */}
            <select 
              value={language} 
              onChange={(e) => setLanguage(e.target.value)}
              className="px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="de">Deutsch</option>
              <option value="tr">Türkçe</option>
              <option value="en">English</option>
              <option value="fr">Français</option>
              <option value="la">Latina</option>
            </select>

            {/* Currency selector */}
            <select 
              value={currency} 
              onChange={(e) => setCurrency(e.target.value)}
              className="px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {Object.entries(currencies).map(([code, info]) => (
                <option key={code} value={code}>{info.symbol} {code}</option>
              ))}
            </select>

            {/* Cart */}
            <button 
              onClick={() => setCurrentPage('cart')}
              className="relative p-2 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m0 0h8" />
              </svg>
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>

            {/* User menu */}
            {user ? (
              <div className="flex items-center space-x-2">
                <span className="text-gray-700">Hello, {user.full_name}!</span>
                {user.is_admin && (
                  <button 
                    onClick={() => setCurrentPage('admin')}
                    className="px-3 py-1 bg-purple-600 text-white text-sm rounded hover:bg-purple-700"
                  >
                    {t('nav.admin')}
                  </button>
                )}
                <button 
                  onClick={logout}
                  className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700"
                >
                  {t('nav.logout')}
                </button>
              </div>
            ) : (
              <div className="flex space-x-2">
                <button 
                  onClick={() => setCurrentPage('login')}
                  className="px-4 py-2 text-blue-600 hover:text-blue-800"
                >
                  {t('nav.login')}
                </button>
                <button 
                  onClick={() => setCurrentPage('register')}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  {t('nav.register')}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

// Home Page
const HomePage = () => {
  const { t, categories, language, setCurrentPage } = useContext(AppContext);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900 text-white">
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div 
          className="relative container mx-auto px-4 py-24 md:py-32 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1757981989497-fa816e1f1634')`,
            backgroundBlendMode: 'overlay'
          }}
        >
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              {t('hero.title')}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              {t('hero.subtitle')}
            </p>
            <button 
              onClick={() => setCurrentPage('products')}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
            >
              {t('hero.cta')}
            </button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">{t('products.title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category) => (
              <div key={category.id} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-lg shadow-lg transform group-hover:scale-105 transition-all duration-300">
                  <img 
                    src={category.image_url} 
                    alt={category.name[language] || category.name.en} 
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-70"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl font-bold text-white mb-2">
                      {category.name[language] || category.name.en}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button 
              onClick={() => setCurrentPage('products')}
              className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              {t('products.viewAll')}
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Fast Production</h3>
              <p className="text-gray-600">Quick turnaround times for all your printing needs</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Quality Guaranteed</h3>
              <p className="text-gray-600">Premium materials and professional printing standards</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Worldwide Shipping</h3>
              <p className="text-gray-600">Fast and reliable delivery across Europe</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Products Page
const ProductsPage = () => {
  const { products, categories, language, currency, currencies, addToCart, t } = useContext(AppContext);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category_id === selectedCategory);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">{t('products.title')}</h1>
      
      {/* Category Filter */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-lg font-medium ${
              selectedCategory === 'all' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            All Categories
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-lg font-medium ${
                selectedCategory === category.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {category.name[language] || category.name.en}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <div key={product.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <img 
              src={product.image_urls[0] || 'https://via.placeholder.com/300x200'} 
              alt={product.name[language] || product.name.en}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold mb-2 text-gray-800">
                {product.name[language] || product.name.en}
              </h3>
              <p className="text-gray-600 text-sm mb-3">
                {product.description[language] || product.description.en}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-blue-600">
                  {currencies[currency].symbol}{product.price[currency] || '0.00'}
                </span>
                {product.in_stock ? (
                  <button
                    onClick={() => addToCart(product.id)}
                    className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded hover:bg-blue-700 transition-colors"
                  >
                    {t('products.addToCart')}
                  </button>
                ) : (
                  <span className="px-4 py-2 bg-gray-400 text-white text-sm font-medium rounded cursor-not-allowed">
                    {t('products.outOfStock')}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-16">
          <p className="text-gray-500 text-lg">No products found in this category.</p>
        </div>
      )}
    </div>
  );
};

// Cart Page
const CartPage = () => {
  const { cart, products, currency, currencies, updateCartQuantity, removeFromCart, getCartTotal, checkout, user, t } = useContext(AppContext);
  const [showCheckout, setShowCheckout] = useState(false);
  const [shippingAddress, setShippingAddress] = useState('');
  const [orderStatus, setOrderStatus] = useState('');

  const handleCheckout = async () => {
    if (!user) {
      alert('Please login first');
      return;
    }
    
    if (!shippingAddress.trim()) {
      alert('Please enter shipping address');
      return;
    }

    const result = await checkout(shippingAddress);
    if (result.success) {
      setOrderStatus('success');
      setShowCheckout(false);
    } else {
      alert(result.error || 'Checkout failed');
    }
  };

  if (orderStatus === 'success') {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto bg-green-50 border border-green-200 rounded-lg p-8">
          <div className="w-16 h-16 bg-green-500 rounded-full mx-auto mb-4 flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-green-800 mb-2">{t('order.success')}</h2>
          <p className="text-green-600">Your order has been processed successfully.</p>
          <button 
            onClick={() => {setOrderStatus(''); setShippingAddress('');}}
            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">{t('cart.title')}</h1>

      {cart.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500 text-lg mb-4">{t('cart.empty')}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {cart.map((item) => {
                const product = products.find(p => p.id === item.productId);
                if (!product) return null;

                return (
                  <div key={item.productId} className="bg-white rounded-lg shadow-md p-4 flex items-center space-x-4">
                    <img 
                      src={product.image_urls[0] || 'https://via.placeholder.com/100x100'} 
                      alt={product.name.en}
                      className="w-20 h-20 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-800">
                        {product.name.en}
                      </h3>
                      <p className="text-gray-600">
                        {currencies[currency].symbol}{product.price[currency]}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateCartQuantity(item.productId, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded hover:bg-gray-300"
                      >
                        -
                      </button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.productId, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded hover:bg-gray-300"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.productId)}
                      className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700"
                    >
                      {t('cart.remove')}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-4">Order Summary</h3>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>{currencies[currency].symbol}{getCartTotal()}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping:</span>
                <span>Free</span>
              </div>
              <hr className="my-2" />
              <div className="flex justify-between text-lg font-semibold">
                <span>{t('cart.total')}:</span>
                <span>{currencies[currency].symbol}{getCartTotal()}</span>
              </div>
            </div>

            {!showCheckout ? (
              <button
                onClick={() => setShowCheckout(true)}
                className="w-full py-3 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700"
              >
                {t('cart.checkout')}
              </button>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('order.shipping')}
                  </label>
                  <textarea
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    placeholder="Enter your shipping address..."
                    className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows="3"
                  />
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full py-3 bg-green-600 text-white font-semibold rounded hover:bg-green-700"
                >
                  {t('order.placeOrder')} ({currencies[currency].symbol}{getCartTotal()})
                </button>
                <button
                  onClick={() => setShowCheckout(false)}
                  className="w-full py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// Login Page
const LoginPage = () => {
  const { login, setCurrentPage, loading, t } = useContext(AppContext);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(formData.email, formData.password);
    if (!result.success) {
      setError(result.error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-center mb-6">{t('auth.loginTitle')}</h2>
        
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('auth.email')}
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('auth.password')}
            </label>
            <input
              type="password"
              required
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Signing in...' : t('auth.login')}
          </button>
        </form>

        <p className="text-center mt-4 text-gray-600">
          Don't have an account?{' '}
          <button 
            onClick={() => setCurrentPage('register')}
            className="text-blue-600 hover:text-blue-800"
          >
            Register here
          </button>
        </p>
      </div>
    </div>
  );
};

// Register Page
const RegisterPage = () => {
  const { register, setCurrentPage, loading, t } = useContext(AppContext);
  const [formData, setFormData] = useState({
    email: '', password: '', full_name: '', phone: '', address: ''
  });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await register(formData);
    if (!result.success) {
      setError(result.error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-center mb-6">{t('auth.registerTitle')}</h2>
        
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('auth.fullName')}
            </label>
            <input
              type="text"
              required
              value={formData.full_name}
              onChange={(e) => setFormData({...formData, full_name: e.target.value})}
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('auth.email')}
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('auth.password')}
            </label>
            <input
              type="password"
              required
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('auth.phone')}
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('auth.address')}
            </label>
            <textarea
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows="3"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Creating account...' : t('auth.register')}
          </button>
        </form>

        <p className="text-center mt-4 text-gray-600">
          Already have an account?{' '}
          <button 
            onClick={() => setCurrentPage('login')}
            className="text-blue-600 hover:text-blue-800"
          >
            Sign in here
          </button>
        </p>
      </div>
    </div>
  );
};

// Admin Page
const AdminPage = () => {
  const { user, categories, products, language } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState('products');
  
  if (!user || !user.is_admin) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-red-600">Access Denied</h2>
        <p className="text-gray-600">You need admin privileges to access this page.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Admin Dashboard</h1>
      
      {/* Navigation Tabs */}
      <div className="border-b border-gray-200 mb-8">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('products')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'products'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Products ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'orders'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Orders
          </button>
        </nav>
      </div>

      {/* Content */}
      {activeTab === 'products' && <AdminProducts />}
      {activeTab === 'orders' && <AdminOrders />}
    </div>
  );
};

// Admin Products Component
const AdminProducts = () => {
  const { products, categories, language, API_BASE } = useContext(AppContext);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Products Management</h2>
        <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          Add New Product
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Product
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Category
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Price (EUR)
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Stock
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {products.map((product) => {
              const category = categories.find(c => c.id === product.category_id);
              return (
                <tr key={product.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <img 
                        className="h-10 w-10 rounded object-cover" 
                        src={product.image_urls[0] || 'https://via.placeholder.com/40x40'} 
                        alt={product.name[language] || product.name.en}
                      />
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {product.name[language] || product.name.en}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {category ? (category.name[language] || category.name.en) : 'Unknown'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    €{product.price.EUR || '0.00'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      product.in_stock 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {product.in_stock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-indigo-600 hover:text-indigo-900 mr-3">Edit</button>
                    <button className="text-red-600 hover:text-red-900">Delete</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Admin Orders Component  
const AdminOrders = () => {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Orders Management</h2>
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600">Orders will be displayed here when available.</p>
        <p className="text-gray-500 text-sm mt-2">
          This is a mock implementation. In a real application, orders would be loaded from the backend.
        </p>
      </div>
    </div>
  );
};

// Footer
const Footer = () => {
  const { t } = useContext(AppContext);
  
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">{t('company.name')}</h3>
            <p className="text-gray-400">
              Professional printing solutions for businesses across Europe.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">{t('nav.products')}</a></li>
              <li><a href="#" className="hover:text-white">{t('footer.about')}</a></li>
              <li><a href="#" className="hover:text-white">{t('footer.contact')}</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">{t('footer.privacy')}</a></li>
              <li><a href="#" className="hover:text-white">{t('footer.terms')}</a></li>
              <li><a href="#" className="hover:text-white">FAQ</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="text-gray-400 space-y-2">
              <p>Email: info@printland24.com</p>
              <p>Phone: +49 123 456 789</p>
              <p>Address: Berlin, Germany</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-8 mt-8 text-center text-gray-400">
          <p>&copy; 2025 Printland24. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default App;