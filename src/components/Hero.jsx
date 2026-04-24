import { useEffect, useRef } from 'react';
import './Hero.css';

const Hero = ({ onShopNow }) => {
  const heroRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = heroRef.current?.querySelectorAll('.reveal');
    elements?.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const stats = [
    { value: '50K+', label: 'Happy Customers' },
    { value: '10K+', label: 'Products' },
    { value: '99%', label: 'Satisfaction' },
    { value: '24/7', label: 'Support' },
  ];

  return (
    <section id="home" className="hero" ref={heroRef}>
      {/* Background */}
      <div className="hero-bg">
        <div className="hero-orb hero-orb-1"></div>
        <div className="hero-orb hero-orb-2"></div>
        <div className="hero-orb hero-orb-3"></div>
        <div className="hero-grid"></div>
      </div>

      <div className="container">
        <div className="hero-content">
          {/* Left side */}
          <div className="hero-text">
            <div className="hero-badge reveal">
              <span className="badge-dot"></span>
              ✨ New Collection 2025 — Up to 50% Off
            </div>

            <h1 className="hero-title reveal delay-1">
              Discover Your
              <span className="gradient-text"> Perfect Style</span>
              <br />With Jaanexa
            </h1>

            <p className="hero-subtitle reveal delay-2">
              Explore thousands of premium products curated just for you. 
              From fashion to tech — find everything with free shipping on orders over $50.
            </p>

            <div className="hero-actions reveal delay-3">
              <button className="btn btn-primary hero-cta" onClick={onShopNow} id="hero-shop-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{width:'18px',height:'18px'}}>
                  <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                </svg>
                Shop Now
              </button>
              <button
                className="btn btn-outline hero-cta-secondary"
                onClick={() => document.getElementById('about')?.scrollIntoView({behavior:'smooth'})}
              >
                Learn More
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{width:'16px',height:'16px'}}>
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            </div>

            {/* Trust badges */}
            <div className="hero-trust reveal delay-4">
              <div className="trust-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12l5 5L20 7"/>
                </svg>
                <span>Free Returns</span>
              </div>
              <div className="trust-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="1" y="3" width="22" height="16" rx="2" ry="2"/><path d="M1 9h22"/>
                </svg>
                <span>Secure Payment</span>
              </div>
              <div className="trust-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span>Fast Delivery</span>
              </div>
            </div>
          </div>

          {/* Right side - Product showcase */}
          <div className="hero-visual reveal delay-2">
            <div className="hero-card-stack">
              {/* Main product card */}
              <div className="hero-product-card main-card animate-float">
                <div className="product-card-img">
                  <div className="product-img-placeholder">
                    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect width="100" height="100" rx="20" fill="url(#heroGrad1)"/>
                      <path d="M30 65 L50 35 L70 65" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round"/>
                      <circle cx="50" cy="52" r="8" fill="white" fillOpacity="0.3"/>
                      <defs>
                        <linearGradient id="heroGrad1" x1="0" y1="0" x2="100" y2="100">
                          <stop stopColor="#6366f1"/><stop offset="1" stopColor="#ec4899"/>
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                  <div className="card-badge-discount">-40%</div>
                </div>
                <div className="product-card-info">
                  <p className="product-card-category">Premium Fashion</p>
                  <h3 className="product-card-name">Designer Collection</h3>
                  <div className="product-card-price">
                    <span className="price-current">$59.99</span>
                    <span className="price-old">$99.99</span>
                  </div>
                  <div className="product-card-rating">
                    {'★★★★★'.split('').map((s, i) => <span key={i} className="star">{s}</span>)}
                    <span className="rating-count">(128)</span>
                  </div>
                </div>
              </div>

              {/* Floating mini cards */}
              <div className="hero-mini-card mini-card-1">
                <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="40" height="40" rx="10" fill="url(#mg2)"/>
                  <path d="M20 10 L28 20 L20 30 L12 20Z" fill="white" fillOpacity="0.8"/>
                  <defs>
                    <linearGradient id="mg2" x1="0" y1="0" x2="40" y2="40">
                      <stop stopColor="#f59e0b"/><stop offset="1" stopColor="#ef4444"/>
                    </linearGradient>
                  </defs>
                </svg>
                <div>
                  <div className="mini-card-name">Electronics</div>
                  <div className="mini-card-price">From $29</div>
                </div>
              </div>

              <div className="hero-mini-card mini-card-2">
                <div className="mini-card-icon">🎁</div>
                <div>
                  <div className="mini-card-name">Free Gift</div>
                  <div className="mini-card-price">On $100+</div>
                </div>
              </div>

              <div className="hero-order-card">
                <div className="order-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2.5">
                    <path d="M5 12l5 5L20 7"/>
                  </svg>
                </div>
                <div>
                  <div className="order-title">Order Placed!</div>
                  <div className="order-sub">Delivering in 2 days 🚀</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="hero-stats reveal delay-5">
          {stats.map((stat, i) => (
            <div className="stat-card" key={i}>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <div className="scroll-dot"></div>
      </div>
    </section>
  );
};

export default Hero;
