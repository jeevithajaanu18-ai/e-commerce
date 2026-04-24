import { useState, useEffect, useRef } from 'react';
import './Products.css';

const CATEGORIES = ['All', 'Electronics', 'Fashion', 'Home & Living', 'Beauty', 'Sports', 'Jewelry'];

const PRODUCTS = [
  {
    id: 1, name: 'Wireless Noise-Cancel Headphones', category: 'Electronics',
    price: 89.99, originalPrice: 149.99, rating: 4.8, reviews: 256,
    badge: 'Best Seller', emoji: '🎧', gradient: 'linear-gradient(135deg, #667eea, #764ba2)',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600',
    description: 'Premium audio quality with 30hr battery life',
  },
  {
    id: 2, name: 'Smart Watch Series X', category: 'Electronics',
    price: 199.99, originalPrice: 299.99, rating: 4.9, reviews: 512,
    badge: 'New', emoji: '⌚', gradient: 'linear-gradient(135deg, #f093fb, #f5576c)',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600',
    description: 'Health tracking, GPS, AMOLED display',
  },
  {
    id: 3, name: 'Premium Cotton T-Shirt', category: 'Fashion',
    price: 34.99, originalPrice: 59.99, rating: 4.6, reviews: 189,
    badge: 'Sale', emoji: '👕', gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=600',
    description: '100% organic cotton, multiple colors',
  },
  {
    id: 4, name: 'Leather Crossbody Bag', category: 'Fashion',
    price: 79.99, originalPrice: 120.00, rating: 4.7, reviews: 143,
    badge: '-33%', emoji: '👜', gradient: 'linear-gradient(135deg, #43e97b, #38f9d7)',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=600',
    description: 'Genuine leather, spacious interior',
  },
  {
    id: 5, name: 'Scented Candle Set', category: 'Home & Living',
    price: 29.99, originalPrice: 45.00, rating: 4.5, reviews: 98,
    badge: 'Trending', emoji: '🕯️', gradient: 'linear-gradient(135deg, #fa709a, #fee140)',
    image: 'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&q=80&w=600',
    description: 'Natural soy wax, 60hr burn time',
  },
  {
    id: 6, name: 'Yoga Mat Premium', category: 'Sports',
    price: 49.99, originalPrice: 79.99, rating: 4.8, reviews: 321,
    badge: 'Popular', emoji: '🧘', gradient: 'linear-gradient(135deg, #a18cd1, #fbc2eb)',
    image: 'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?auto=format&fit=crop&q=80&w=600',
    description: 'Non-slip, eco-friendly material',
  },
  {
    id: 7, name: 'Vitamin C Serum', category: 'Beauty',
    price: 24.99, originalPrice: 39.99, rating: 4.6, reviews: 445,
    badge: 'Hot', emoji: '✨', gradient: 'linear-gradient(135deg, #ffecd2, #fcb69f)',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=600',
    description: 'Anti-aging, brightening formula',
  },
  {
    id: 8, name: 'Portable Bluetooth Speaker', category: 'Electronics',
    price: 59.99, originalPrice: 89.99, rating: 4.7, reviews: 287,
    badge: '-33%', emoji: '🔊', gradient: 'linear-gradient(135deg, #30cfd0, #330867)',
    image: 'https://images.unsplash.com/photo-1608156639585-b3a032ef9689?auto=format&fit=crop&q=80&w=600',
    description: 'Waterproof, 20hr playtime',
  },
  {
    id: 9, name: 'Mechanical Gaming Keyboard', category: 'Electronics',
    price: 129.99, originalPrice: 159.99, rating: 4.9, reviews: 412,
    badge: 'Gaming', emoji: '⌨️', gradient: 'linear-gradient(135deg, #2af598 0%, #009efd 100%)',
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=600',
    description: 'RGB backlit, tactile switches, ultra-responsive',
  },
  {
    id: 10, name: 'Minimalist Wall Clock', category: 'Home & Living',
    price: 45.00, originalPrice: 65.00, rating: 4.7, reviews: 86,
    badge: 'Modern', emoji: '🕒', gradient: 'linear-gradient(135deg, #fdfcfb 0%, #e2d1c3 100%)',
    image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&q=80&w=600',
    description: 'Silent movement, sleek wooden finish',
  },
  {
    id: 11, name: 'Sun Protection Sunglasses', category: 'Fashion',
    price: 120.00, originalPrice: 180.00, rating: 4.8, reviews: 224,
    badge: 'UV400', emoji: '🕶️', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=600',
    description: 'Polarized lenses, classic aviator style',
  },
  {
    id: 12, name: 'Eco-Friendly Water Bottle', category: 'Sports',
    price: 25.00, originalPrice: 35.00, rating: 4.9, reviews: 560,
    badge: 'Eco', emoji: '🧪', gradient: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)',
    image: 'https://images.unsplash.com/photo-1602143301015-818ae036d17e?auto=format&fit=crop&q=80&w=600',
    description: 'BPA free, stainless steel, keeps cold for 24h',
  },
  {
    id: 13, name: 'Face Moisturizer Pro', category: 'Beauty',
    price: 35.00, originalPrice: 50.00, rating: 4.7, reviews: 188,
    badge: 'Organic', emoji: '🧴', gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=600',
    description: 'Hydrating, non-greasy, all skin types',
  },
  {
    id: 14, name: 'Ceramic Coffee Mug Set', category: 'Home & Living',
    price: 39.99, originalPrice: 55.00, rating: 4.6, reviews: 72,
    badge: 'Handmade', emoji: '☕', gradient: 'linear-gradient(135deg, #accbee 0%, #e7f0fd 100%)',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=600',
    description: 'Set of 4, microwave and dishwasher safe',
  },
  {
    id: 15, name: 'Smart Home Hub', category: 'Electronics',
    price: 149.99, originalPrice: 199.99, rating: 4.8, reviews: 156,
    badge: 'Smart', emoji: '🏠', gradient: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)',
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=600',
    description: 'Control your entire home with voice or app',
  },
  {
    id: 16, name: 'Silk Sleep Mask', category: 'Beauty',
    price: 19.99, originalPrice: 29.99, rating: 4.9, reviews: 312,
    badge: 'Luxury', emoji: '😴', gradient: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)',
    image: 'https://images.unsplash.com/photo-1582234372722-50d7ccc30ebd?auto=format&fit=crop&q=80&w=600',
    description: '100% pure mulberry silk, block all light',
  },
  {
    id: 17, name: 'Resistance Bands Set', category: 'Sports',
    price: 29.99, originalPrice: 45.00, rating: 4.7, reviews: 215,
    badge: 'Pro', emoji: '💪', gradient: 'linear-gradient(135deg, #ff0844 0%, #ffb199 100%)',
    image: 'https://images.unsplash.com/photo-1598289431512-b97b0917a63a?auto=format&fit=crop&q=80&w=600',
    description: '5 levels of resistance, portable carry bag',
  },
  {
    id: 18, name: 'Oversized Knit Sweater', category: 'Fashion',
    price: 69.99, originalPrice: 95.00, rating: 4.6, reviews: 128,
    badge: 'Cozy', emoji: '🧶', gradient: 'linear-gradient(135deg, #e6e9f0 0%, #eef1f5 100%)',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=600',
    description: 'Soft wool blend, relaxed fit, autumn essential',
  },
  {
    id: 19, name: 'Gold Pendant Necklace', category: 'Jewelry',
    price: 299.99, originalPrice: 399.99, rating: 4.9, reviews: 85,
    badge: '18K Gold', emoji: '📿', gradient: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=600',
    description: 'Handcrafted 18K gold pendant with delicate chain',
  },
  {
    id: 20, name: 'Diamond Stud Earrings', category: 'Jewelry',
    price: 499.00, originalPrice: 650.00, rating: 5.0, reviews: 42,
    badge: 'Premium', emoji: '💎', gradient: 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600',
    description: 'Brilliant cut diamonds set in white gold',
  },
  {
    id: 21, name: 'Silver Charm Bracelet', category: 'Jewelry',
    price: 85.00, originalPrice: 120.00, rating: 4.7, reviews: 156,
    badge: 'Sterling', emoji: '⛓️', gradient: 'linear-gradient(135deg, #cfd9df 0%, #e2ebf0 100%)',
    image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=600',
    description: 'Sterling silver bracelet with customizable charms',
  },
  {
    id: 22, name: 'Rose Gold Ring', category: 'Jewelry',
    price: 150.00, originalPrice: 210.00, rating: 4.8, reviews: 94,
    badge: 'Classic', emoji: '💍', gradient: 'linear-gradient(135deg, #fdfcfb 0%, #e2d1c3 100%)',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=600',
    description: 'Elegant rose gold band with minimalist design',
  },
  {
    id: 23, name: 'Apple iPhone 15 Pro Max', category: 'Electronics',
    price: 1099.00, originalPrice: 1199.00, rating: 4.9, reviews: 842,
    badge: 'Premium', emoji: '📱', gradient: 'linear-gradient(135deg, #232526 0%, #414345 100%)',
    image: '/iphone.png',
    description: 'Titanium design, A17 Pro chip, Pro camera system',
  },
  {
    id: 24, name: 'Nike Air Jordan 1 Retro', category: 'Fashion',
    price: 170.00, originalPrice: 210.00, rating: 4.8, reviews: 1250,
    badge: 'Limited', emoji: '👟', gradient: 'linear-gradient(135deg, #f85032 0%, #e73827 100%)',
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=600',
    description: 'The iconic sneaker that started it all',
  },
  {
    id: 25, name: 'Sony PlayStation 5 Console', category: 'Electronics',
    price: 499.99, originalPrice: 549.99, rating: 5.0, reviews: 2100,
    badge: 'Bestseller', emoji: '🎮', gradient: 'linear-gradient(135deg, #ffffff 0%, #00439c 100%)',
    image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&q=80&w=600',
    description: 'Lightning speed with ultra-high speed SSD',
  },
  {
    id: 26, name: 'Ray-Ban Wayfarer Classic', category: 'Fashion',
    price: 163.00, originalPrice: 210.00, rating: 4.7, reviews: 680,
    badge: 'Iconic', emoji: '🕶️', gradient: 'linear-gradient(135deg, #1e1e1e 0%, #2c3e50 100%)',
    image: 'https://images.unsplash.com/photo-1511499767390-903390e62bc0?auto=format&fit=crop&q=80&w=600',
    description: 'The most recognizable style in sunglasses history',
  },
  {
    id: 27, name: 'Dyson Airwrap Multi-Styler', category: 'Beauty',
    price: 599.00, originalPrice: 650.00, rating: 4.9, reviews: 320,
    badge: 'Exclusive', emoji: '💇', gradient: 'linear-gradient(135deg, #ff00cc 0%, #333399 100%)',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=600',
    description: 'Curls, waves, smooths, and dries with no extreme heat',
  },
  {
    id: 28, name: 'Dot & Key Vit C Sorbet', category: 'Beauty',
    price: 15.99, originalPrice: 22.00, rating: 4.7, reviews: 450,
    badge: 'Glowing', emoji: '🧴', gradient: 'linear-gradient(135deg, #fff1eb 0%, #ace0f9 100%)',
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=600',
    description: 'Glow-boosting moisturizer with super-brightening Vitamin C',
  },
  {
    id: 29, name: 'Mamaearth Onion Hair Oil', category: 'Beauty',
    price: 12.50, originalPrice: 18.00, rating: 4.6, reviews: 1280,
    badge: 'Natural', emoji: '🌿', gradient: 'linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)',
    image: 'https://images.unsplash.com/photo-1631730359585-38a4935cbb6b?auto=format&fit=crop&q=80&w=600',
    description: 'For hair regrowth and hair fall control with 100% natural oils',
  },
  {
    id: 30, name: 'Casio Vintage Digital Watch', category: 'Electronics',
    price: 45.00, originalPrice: 60.00, rating: 4.8, reviews: 3400,
    badge: 'Retro', emoji: '⌚', gradient: 'linear-gradient(135deg, #cfd9df 0%, #e2ebf0 100%)',
    image: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=600',
    description: 'Classic retro design with LED light, stopwatch, and water resistance',
  },
];

const StarRating = ({ rating, reviews }) => (
  <div className="product-rating">
    <div className="stars">
      {[1, 2, 3, 4, 5].map(star => (
        <span
          key={star}
          className={`star-icon ${star <= Math.floor(rating) ? 'filled' : star - 0.5 <= rating ? 'half' : ''}`}
        >
          ★
        </span>
      ))}
    </div>
    <span className="rating-text">{rating} ({reviews})</span>
  </div>
);

const ProductCard = ({ product, onAddToCart, onWishlistToggle, isWishlisted, loading }) => {
  const [addedAnim, setAddedAnim] = useState(false);

  const handleAddToCart = () => {
    onAddToCart(product);
    setAddedAnim(true);
    setTimeout(() => setAddedAnim(false), 1000);
  };

  if (loading) {
    return (
      <div className="product-card skeleton-card">
        <div className="skeleton skeleton-img"></div>
        <div className="product-card-body">
          <div className="skeleton skeleton-text" style={{width:'60%', height:'12px'}}></div>
          <div className="skeleton skeleton-text" style={{width:'90%', height:'18px', margin:'8px 0'}}></div>
          <div className="skeleton skeleton-text" style={{width:'40%', height:'14px'}}></div>
          <div className="skeleton skeleton-text" style={{width:'70%', height:'14px', margin:'8px 0'}}></div>
          <div className="skeleton skeleton-btn"></div>
        </div>
      </div>
    );
  }

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <div className="product-card" id={`product-${product.id}`}>
      {/* Image */}
      <div className="product-img-wrap">
        <div className="product-img" style={{ background: product.gradient }}>
          {product.image ? (
            <img src={product.image} alt={product.name} className="product-real-img" />
          ) : (
            <span className="product-emoji">{product.emoji}</span>
          )}
        </div>

        {/* Hover overlay */}
        <div className="product-overlay">
          <button
            className="overlay-btn quick-view"
            onClick={() => {}}
            title="Quick View"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
          </button>
        </div>

        {/* Badges */}
        {product.badge && (
          <span className="product-badge">{product.badge}</span>
        )}
        <span className="product-discount">-{discount}%</span>

        {/* Wishlist btn */}
        <button
          className={`wishlist-toggle ${isWishlisted ? 'active' : ''}`}
          onClick={() => onWishlistToggle(product)}
          aria-label="Add to wishlist"
        >
          <svg viewBox="0 0 24 24" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.5">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>

      {/* Info */}
      <div className="product-card-body">
        <span className="product-cat-tag">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-desc">{product.description}</p>
        <StarRating rating={product.rating} reviews={product.reviews} />

        <div className="product-footer">
          <div className="product-prices">
            <span className="product-price">${product.price}</span>
            <span className="product-orig-price">${product.originalPrice}</span>
          </div>
          <button
            className={`add-cart-btn ${addedAnim ? 'added' : ''}`}
            onClick={handleAddToCart}
            id={`add-cart-${product.id}`}
          >
            {addedAnim ? (
              <>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M5 12l5 5L20 7"/>
                </svg>
                Added!
              </>
            ) : (
              <>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                </svg>
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

const Products = ({ onAddToCart, wishlist, onWishlistToggle }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleSearch = (e) => {
      setSearchQuery(e.detail);
      setActiveCategory('All');
    };
    window.addEventListener('searchProducts', handleSearch);
    return () => window.removeEventListener('searchProducts', handleSearch);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.05 }
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const filteredProducts = PRODUCTS
    .filter(p => activeCategory === 'All' || p.category === activeCategory)
    .filter(p =>
      !searchQuery ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

  return (
    <section id="products" className="section products-section" ref={sectionRef}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-badge">🛍️ Our Products</span>
          <h2 className="section-title">
            Curated <span>Collections</span>
          </h2>
          <p className="section-subtitle">
            Discover our hand-picked selection of premium products across all categories
          </p>
        </div>

        {/* Filters */}
        <div className="products-controls reveal">
          <div className="category-tabs">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`cat-tab ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => { setActiveCategory(cat); setSearchQuery(''); }}
                id={`cat-${cat.replace(/\s/g, '-').toLowerCase()}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="products-sort">
            {searchQuery && (
              <div className="search-result-tag">
                Results for: "<strong>{searchQuery}</strong>"
                <button onClick={() => setSearchQuery('')} className="clear-search">✕</button>
              </div>
            )}
            <select
              className="sort-select"
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              id="sort-products"
            >
              <option value="default">Sort By</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="no-products">
            <div className="no-products-icon">🔍</div>
            <h3>No products found</h3>
            <p>Try adjusting your search or filter</p>
            <button className="btn btn-primary" onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}>
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map((product, i) => (
              <div key={product.id} className="reveal" style={{ animationDelay: `${i * 0.05}s` }}>
                <ProductCard
                  product={product}
                  onAddToCart={onAddToCart}
                  onWishlistToggle={onWishlistToggle}
                  isWishlisted={wishlist.some(w => w.id === product.id)}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Products;
