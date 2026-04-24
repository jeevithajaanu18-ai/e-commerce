import './Wishlist.css';

const Wishlist = ({ wishlist, onClose, onRemove, onMoveToCart }) => {
  return (
    <>
      <div className="sidebar-overlay" onClick={onClose} />
      <div className="sidebar wishlist-sidebar">
        {/* Header */}
        <div className="sidebar-header">
          <div className="sidebar-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            <div>
              <h2>My Wishlist</h2>
              <span className="sidebar-count">{wishlist.length} saved item{wishlist.length !== 1 ? 's' : ''}</span>
            </div>
          </div>
          <button className="sidebar-close" onClick={onClose} id="wishlist-close-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="sidebar-body">
          {wishlist.length === 0 ? (
            <div className="sidebar-empty">
              <div className="empty-icon">❤️</div>
              <h3>Your wishlist is empty</h3>
              <p>Save your favorite products here!</p>
            </div>
          ) : (
            <div className="sidebar-items">
              {wishlist.map(item => (
                <div className="wishlist-item" key={item.id}>
                  <div className="cart-item-img" style={{ background: item.gradient }}>
                    <span className="cart-emoji">{item.emoji}</span>
                  </div>
                  <div className="wishlist-item-info">
                    <div className="cart-item-name">{item.name}</div>
                    <div className="wishlist-item-cat">{item.category}</div>
                    <div className="wishlist-item-prices">
                      <span className="wishlist-price">${item.price}</span>
                      <span className="wishlist-orig">${item.originalPrice}</span>
                    </div>
                  </div>
                  <div className="wishlist-actions">
                    <button
                      className="move-cart-btn"
                      onClick={() => onMoveToCart(item)}
                      title="Move to cart"
                      id={`wishlist-cart-${item.id}`}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                      </svg>
                    </button>
                    <button
                      className="remove-btn"
                      onClick={() => onRemove(item.id)}
                      title="Remove from wishlist"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M18 6L6 18M6 6l12 12"/>
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {wishlist.length > 0 && (
          <div className="sidebar-footer">
            <button
              className="btn btn-primary"
              style={{ width: '100%', padding: '14px' }}
              onClick={() => {
                wishlist.forEach(item => onMoveToCart(item));
              }}
              id="move-all-to-cart"
            >
              Move All to Cart
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{width:'18px',height:'18px'}}>
                <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Wishlist;
