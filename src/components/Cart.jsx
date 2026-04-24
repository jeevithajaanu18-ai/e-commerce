import './Cart.css';

const Cart = ({ cart, onClose, onRemove, onUpdateQty, onCheckout }) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <>
      <div className="sidebar-overlay" onClick={onClose} />
      <div className="sidebar cart-sidebar">
        {/* Header */}
        <div className="sidebar-header">
          <div className="sidebar-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            <div>
              <h2>Shopping Cart</h2>
              <span className="sidebar-count">{itemCount} item{itemCount !== 1 ? 's' : ''}</span>
            </div>
          </div>
          <button className="sidebar-close" onClick={onClose} id="cart-close-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="sidebar-body">
          {cart.length === 0 ? (
            <div className="sidebar-empty">
              <div className="empty-icon">🛒</div>
              <h3>Your cart is empty</h3>
              <p>Add some products to get started!</p>
            </div>
          ) : (
            <div className="sidebar-items">
              {cart.map(item => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-item-img" style={{ background: item.gradient }}>
                    <span className="cart-emoji">{item.emoji}</span>
                  </div>
                  <div className="cart-item-info">
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-price">${item.price.toFixed(2)}</div>
                    <div className="cart-item-controls">
                      <button
                        className="qty-btn"
                        onClick={() => onUpdateQty(item.id, item.qty - 1)}
                        disabled={item.qty <= 1}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="qty-display">{item.qty}</span>
                      <button
                        className="qty-btn"
                        onClick={() => onUpdateQty(item.id, item.qty + 1)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="cart-item-right">
                    <div className="cart-item-total">
                      ${(item.price * item.qty).toFixed(2)}
                    </div>
                    <button
                      className="remove-btn"
                      onClick={() => onRemove(item.id)}
                      aria-label="Remove item"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="3 6 5 6 21 6"/>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="sidebar-footer">
            <div className="cart-summary">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span className="free-tag">{total >= 50 ? 'Free' : '$4.99'}</span>
              </div>
              <div className="summary-row summary-total">
                <span>Total</span>
                <span>${(total + (total >= 50 ? 0 : 4.99)).toFixed(2)}</span>
              </div>
            </div>
            {total < 50 && (
              <div className="free-shipping-bar">
                <div className="bar-text">
                  Add <strong>${(50 - total).toFixed(2)}</strong> more for free shipping!
                </div>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${Math.min((total/50)*100, 100)}%` }}></div>
                </div>
              </div>
            )}
            <button className="btn btn-primary checkout-btn" id="checkout-btn" onClick={onCheckout}>
              Proceed to Checkout
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{width:'18px',height:'18px'}}>
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
