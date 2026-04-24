import { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Products from './components/Products';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cart from './components/Cart';
import Wishlist from './components/Wishlist';
import PaymentModal from './components/PaymentModal';
import './index.css';
import './App.css';

const LS_CART = 'jaanexa_cart';
const LS_WISHLIST = 'jaanexa_wishlist';
const LS_THEME = 'jaanexa_theme';

const getLS = (key, fallback) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    // Ignore localStorage errors
    return fallback;
  }
};

const setLS = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore localStorage errors
  }
};

const ToastContainer = ({ toasts }) => (
  <div className="toast-container" aria-live="polite">
    {toasts.map(toast => (
      <div key={toast.id} className={`toast toast-${toast.type}`}>
        <span style={{ fontSize: '1.2rem' }}>{toast.icon}</span>
        {toast.message}
      </div>
    ))}
  </div>
);

function App() {
  const [theme, setTheme] = useState(() => getLS(LS_THEME, 'light'));
  const [cart, setCart] = useState(() => getLS(LS_CART, []));
  const [wishlist, setWishlist] = useState(() => getLS(LS_WISHLIST, []));
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    setLS(LS_THEME, theme);
  }, [theme]);

  useEffect(() => { setLS(LS_CART, cart); }, [cart]);
  useEffect(() => { setLS(LS_WISHLIST, wishlist); }, [wishlist]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setCartOpen(false);
        setWishlistOpen(false);
        setPaymentOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = (cartOpen || wishlistOpen || paymentOpen) ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [cartOpen, wishlistOpen, paymentOpen]);

  const showToast = useCallback((message, icon = '✓', type = 'cart') => {
    const id = Date.now();
    setToasts(prev => [...prev.slice(-2), { id, message, icon, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  }, []);

  const addToCart = useCallback((product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        showToast('Quantity updated!', '🛒', 'cart');
        return prev.map(item =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      showToast('Added to cart!', '🛒', 'cart');
      return [...prev, { ...product, qty: 1 }];
    });
  }, [showToast]);

  const removeFromCart = useCallback((id) => {
    setCart(prev => prev.filter(item => item.id !== id));
    showToast('Item removed from cart', '🗑️', 'remove');
  }, [showToast]);

  const updateCartQty = useCallback((id, qty) => {
    if (qty < 1) return;
    setCart(prev => prev.map(item => item.id === id ? { ...item, qty } : item));
  }, []);

  const toggleWishlist = useCallback((product) => {
    setWishlist(prev => {
      const isIn = prev.some(w => w.id === product.id);
      if (isIn) {
        showToast('Removed from wishlist', '💔', 'remove');
        return prev.filter(w => w.id !== product.id);
      }
      showToast('Added to wishlist!', '❤️', 'wishlist');
      return [...prev, product];
    });
  }, [showToast]);

  const removeFromWishlist = useCallback((id) => {
    setWishlist(prev => prev.filter(w => w.id !== id));
    showToast('Removed from wishlist', '💔', 'remove');
  }, [showToast]);

  const moveToCart = useCallback((product) => {
    addToCart(product);
    setWishlist(prev => prev.filter(w => w.id !== product.id));
  }, [addToCart]);

  const handleCheckout = useCallback(() => {
    setCartOpen(false);
    setPaymentOpen(true);
  }, []);

  const handlePaymentSuccess = useCallback((method) => {
    setPaymentOpen(false);
    setCart([]);
    showToast(`Payment successful with ${method}!`, '💳', 'success');
  }, [showToast]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="app" id="app-root">
      <Header
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onCartOpen={() => { setCartOpen(true); setWishlistOpen(false); }}
        onWishlistOpen={() => { setWishlistOpen(true); setCartOpen(false); }}
        theme={theme}
        toggleTheme={() => setTheme(t => t === 'light' ? 'dark' : 'light')}
      />
      <main>
        <Hero onShopNow={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })} />
        <Products
          onAddToCart={addToCart}
          wishlist={wishlist}
          onWishlistToggle={toggleWishlist}
        />
        <About />
        <Contact />
      </main>
      <Footer />
      {cartOpen && (
        <Cart
          cart={cart}
          onClose={() => setCartOpen(false)}
          onRemove={removeFromCart}
          onUpdateQty={updateCartQty}
          onCheckout={handleCheckout}
        />
      )}
      {wishlistOpen && (
        <Wishlist
          wishlist={wishlist}
          onClose={() => setWishlistOpen(false)}
          onRemove={removeFromWishlist}
          onMoveToCart={moveToCart}
        />
      )}
      {paymentOpen && (
        <PaymentModal
          isOpen={paymentOpen}
          onClose={() => setPaymentOpen(false)}
          cart={cart}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}
      <ToastContainer toasts={toasts} />
    </div>
  );
}

export default App;
