import './Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();

  const footerLinks = {
    Shop: ['New Arrivals', 'Best Sellers', 'Sale', 'Electronics', 'Fashion', 'Home & Living'],
    Company: ['About Us', 'Careers', 'Press', 'Blog', 'Partners', 'Affiliate Program'],
    Support: ['Help Center', 'Contact Us', 'Returns', 'Track Order', 'Size Guide', 'Gift Cards'],
    Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Accessibility'],
  };

  const handleScroll = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer" id="footer">
      {/* Newsletter Banner */}
      <div className="newsletter-banner">
        <div className="container">
          <div className="newsletter-content">
            <div className="newsletter-text">
              <h3>Get Exclusive Deals 🎁</h3>
              <p>Subscribe to our newsletter and get 15% off your first order</p>
            </div>
            <form
              className="newsletter-form"
              onSubmit={(e) => { e.preventDefault(); e.target.querySelector('input').value = ''; }}
            >
              <div className="newsletter-input-wrap">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="newsletter-input"
                  id="newsletter-email"
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary newsletter-btn" id="newsletter-submit">
                Subscribe
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{width:'16px',height:'16px'}}>
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Brand */}
            <div className="footer-brand">
              <a href="#home" className="footer-logo" onClick={() => handleScroll('home')}>
                <div className="footer-logo-icon">
                  <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="16" fill="url(#footerLogoGrad)"/>
                    <path d="M8 12h16M8 16h12M8 20h8" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                    <defs>
                      <linearGradient id="footerLogoGrad" x1="0" y1="0" x2="32" y2="32">
                        <stop stopColor="#6366f1"/><stop offset="1" stopColor="#ec4899"/>
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <span className="footer-logo-text">Jaa<span>nexa</span></span>
              </a>
              <p className="footer-brand-desc">
                Your premium shopping destination for curated products across fashion, 
                electronics, and lifestyle. Quality you can trust, prices you'll love.
              </p>

              {/* Ratings */}
              <div className="footer-rating">
                <div className="footer-stars">{'★★★★★'}</div>
                <span>4.9/5 · Trusted by 50K+ customers</span>
              </div>

              {/* Payment icons */}
              <div className="payment-methods">
                <span className="payment-label">We accept:</span>
                <div className="payment-icons">
                  {['VISA', 'MC', 'AMEX', 'PAYPAL', 'APPLE'].map(p => (
                    <span key={p} className="payment-icon">{p}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Links */}
            {Object.entries(footerLinks).map(([group, links]) => (
              <div className="footer-col" key={group}>
                <h4 className="footer-col-title">{group}</h4>
                <ul className="footer-col-links">
                  {links.map(link => (
                    <li key={link}>
                      <a
                        href="#"
                        className="footer-link"
                        onClick={(e) => {
                          e.preventDefault();
                          if (link === 'Contact Us') handleScroll('contact');
                          if (link === 'About Us') handleScroll('about');
                        }}
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-inner">
            <p className="footer-copy">
              © {year} Jaanexa. All rights reserved. Made with ❤️
            </p>
            <div className="footer-bottom-links">
              <a href="#" className="footer-bottom-link">Privacy</a>
              <a href="#" className="footer-bottom-link">Terms</a>
              <a href="#" className="footer-bottom-link">Cookies</a>
            </div>
            <button
              className="back-top-btn"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              id="back-to-top"
              title="Back to top"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M18 15l-6-6-6 6"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
