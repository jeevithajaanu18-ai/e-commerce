import { useState } from 'react';
import './PaymentModal.css';

const PaymentModal = ({ isOpen, onClose, cart, onPaymentSuccess }) => {
  const [paymentMethod, setPaymentMethod] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = total >= 50 ? 0 : 4.99;
  const finalTotal = total + shipping;

  const handlePayment = async (method) => {
    setIsProcessing(true);
    setPaymentMethod(method);

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      onPaymentSuccess(method);
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="modal-overlay" onClick={onClose} />
      <div className="payment-modal">
        <div className="modal-header">
          <h2>Complete Your Purchase</h2>
          <button className="modal-close" onClick={onClose}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className="modal-body">
          {/* Order Summary */}
          <div className="order-summary">
            <h3>Order Summary</h3>
            <div className="order-items">
              {cart.map(item => (
                <div key={item.id} className="order-item">
                  <div className="item-info">
                    <span className="item-name">{item.name}</span>
                    <span className="item-qty">Qty: {item.qty}</span>
                  </div>
                  <span className="item-price">${(item.price * item.qty).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="order-totals">
              <div className="total-row">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="total-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="total-row final-total">
                <span>Total</span>
                <span>${finalTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="payment-section">
            <h3>Payment Method</h3>

            {isProcessing ? (
              <div className="processing-payment">
                <div className="spinner"></div>
                <p>Processing {paymentMethod} payment...</p>
              </div>
            ) : (
              <div className="payment-methods">
                {/* Google Pay */}
                <button
                  className="payment-btn google-pay-btn"
                  onClick={() => handlePayment('Google Pay')}
                >
                  <svg viewBox="0 0 24 24" className="gpay-logo">
                    <path d="M12.5 3.5c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 14c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
                    <path d="M12.5 8.5c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
                    <circle cx="12.5" cy="12.5" r="1.5"/>
                  </svg>
                  Pay with Google Pay
                </button>

                {/* Apple Pay */}
                <button
                  className="payment-btn apple-pay-btn"
                  onClick={() => handlePayment('Apple Pay')}
                >
                  <svg viewBox="0 0 24 24" className="apple-logo">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                  </svg>
                  Pay with Apple Pay
                </button>

                {/* Credit Card */}
                <button
                  className="payment-btn credit-card-btn"
                  onClick={() => handlePayment('Credit Card')}
                >
                  <svg viewBox="0 0 24 24" className="card-logo">
                    <rect x="2" y="5" width="20" height="14" rx="2" ry="2"/>
                    <line x1="2" y1="10" x2="22" y2="10"/>
                  </svg>
                  Credit / Debit Card
                </button>

                {/* PayPal */}
                <button
                  className="payment-btn paypal-btn"
                  onClick={() => handlePayment('PayPal')}
                >
                  <svg viewBox="0 0 24 24" className="paypal-logo">
                    <path d="M7.5 3.5h9c.83 0 1.5.67 1.5 1.5v15c0 .83-.67 1.5-1.5 1.5h-9c-.83 0-1.5-.67-1.5-1.5v-15c0-.83.67-1.5 1.5-1.5z"/>
                    <path d="M9 8h6v2H9zM9 11h6v2H9z"/>
                  </svg>
                  Pay with PayPal
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default PaymentModal;