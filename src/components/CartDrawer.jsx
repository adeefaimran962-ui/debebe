import { useEffect } from 'react';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Link, useNavigate } from 'react-router-dom';
import ImageWithFallback from './ImageWithFallback';

const CartDrawer = () => {
  const { 
    cartItems, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    cartItemCount, 
    subtotal, 
    isCartOpen, 
    closeCart 
  } = useShop();
  const navigate = useNavigate();

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isCartOpen) {
        closeCart();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isCartOpen, closeCart]);

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isCartOpen]);

  const handleQuantityChange = (item, change) => {
    const variantKey = `${item.id}-${item.selectedSize || ''}-${item.selectedColor || ''}`;
    const newQuantity = item.quantity + change;
    if (newQuantity >= 1) {
      updateQuantity(variantKey, newQuantity);
    }
  };

  const handleRemove = (item) => {
    const variantKey = `${item.id}-${item.selectedSize || ''}-${item.selectedColor || ''}`;
    removeFromCart(variantKey);
  };

  const handleClearCart = () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      clearCart();
    }
  };

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  const handleContinueShopping = () => {
    closeCart();
    navigate('/shop');
  };

  if (!isCartOpen) return null;

  return (
    <>
      <div className="cart-drawer-overlay" onClick={closeCart} />
      <div className="cart-drawer">
        <div className="cart-drawer-header">
          <h2>YOUR CART</h2>
          <div className="cart-drawer-header-right">
            <span className="item-count">{cartItemCount} ITEMS</span>
            <button onClick={closeCart} className="close-btn" aria-label="Close cart">
              <X size={24} />
            </button>
          </div>
        </div>

        <div className="cart-drawer-content">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <p>Your cart is empty</p>
              <button onClick={handleContinueShopping} className="btn-primary">
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cartItems.map((item) => {
                  const variantKey = `${item.id}-${item.selectedSize || ''}-${item.selectedColor || ''}`;
                  return (
                    <div key={variantKey} className="cart-item">
                      <div className="cart-item-image">
                        <ImageWithFallback src={item.image} alt={item.name} />
                      </div>
                      <div className="cart-item-details">
                        <h4 className="cart-item-name">{item.name}</h4>
                        {item.selectedSize && (
                          <span className="cart-item-variant">Size: {item.selectedSize}</span>
                        )}
                        {item.selectedColor && (
                          <span className="cart-item-variant">Color: {item.selectedColor}</span>
                        )}
                        <span className="cart-item-price">${item.price.toFixed(2)}</span>
                      </div>
                      <div className="cart-item-actions">
                        <div className="quantity-controls">
                          <button 
                            onClick={() => handleQuantityChange(item, -1)}
                            disabled={item.quantity <= 1}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={16} />
                          </button>
                          <span>{item.quantity}</span>
                          <button 
                            onClick={() => handleQuantityChange(item, 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                        <button 
                          onClick={() => handleRemove(item)}
                          className="remove-btn"
                          aria-label="Remove item"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="cart-drawer-footer">
                <div className="cart-subtotal">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <p className="shipping-note">Shipping calculated at checkout</p>
                <button onClick={handleCheckout} className="btn-primary checkout-btn">
                  Checkout
                </button>
                <button onClick={() => navigate('/cart')} className="btn-secondary view-cart-btn">
                  View Cart
                </button>
                <button onClick={handleContinueShopping} className="continue-shopping-btn">
                  Continue Shopping
                </button>
                {cartItems.length > 0 && (
                  <button onClick={handleClearCart} className="clear-cart-btn">
                    Clear Cart
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      <style jsx>{`
        .cart-drawer-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 1000;
          animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .cart-drawer {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: 450px;
          max-width: 100%;
          background: white;
          z-index: 1001;
          display: flex;
          flex-direction: column;
          animation: slideIn 0.3s ease;
        }

        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }

        .cart-drawer-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px;
          border-bottom: 1px solid var(--border-color);
        }

        .cart-drawer-header h2 {
          font-size: 20px;
          font-weight: 500;
          margin: 0;
        }

        .cart-drawer-header-right {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .item-count {
          font-size: 14px;
          color: var(--text-secondary);
        }

        .close-btn {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          cursor: pointer;
          border-radius: 50%;
          transition: background 0.3s ease;
        }

        .close-btn:hover {
          background: var(--bg-secondary);
        }

        .cart-drawer-content {
          flex: 1;
          overflow-y: auto;
          padding: 24px;
        }

        .empty-cart {
          text-align: center;
          padding: 48px 24px;
        }

        .empty-cart p {
          color: var(--text-secondary);
          margin-bottom: 24px;
        }

        .cart-items {
          display: flex;
          flex-direction: column;
          gap: 24px;
          margin-bottom: 24px;
        }

        .cart-item {
          display: flex;
          gap: 16px;
          padding-bottom: 24px;
          border-bottom: 1px solid var(--border-color);
        }

        .cart-item:last-child {
          border-bottom: none;
        }

        .cart-item-image {
          width: 80px;
          height: 100px;
          flex-shrink: 0;
          background: var(--bg-secondary);
        }

        .cart-item-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .cart-item-details {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .cart-item-name {
          font-size: 14px;
          font-weight: 500;
          margin: 0 0 8px;
          line-height: 1.4;
        }

        .cart-item-variant {
          font-size: 12px;
          color: var(--text-secondary);
          margin-bottom: 4px;
        }

        .cart-item-price {
          font-size: 14px;
          font-weight: 600;
          margin-top: auto;
        }

        .cart-item-actions {
          display: flex;
          flex-direction: column;
          gap: 12px;
          align-items: flex-end;
        }

        .quantity-controls {
          display: flex;
          align-items: center;
          border: 1px solid var(--border-color);
        }

        .quantity-controls button {
          width: 32px;
          height: 32px;
          background: white;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.3s ease;
        }

        .quantity-controls button:hover:not(:disabled) {
          background: var(--bg-secondary);
        }

        .quantity-controls button:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        .quantity-controls span {
          width: 40px;
          text-align: center;
          font-size: 14px;
        }

        .remove-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-secondary);
          padding: 4px;
          transition: color 0.3s ease;
        }

        .remove-btn:hover {
          color: var(--sale-color);
        }

        .cart-drawer-footer {
          padding-top: 24px;
          border-top: 1px solid var(--border-color);
        }

        .cart-subtotal {
          display: flex;
          justify-content: space-between;
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 8px;
        }

        .shipping-note {
          font-size: 13px;
          color: var(--text-secondary);
          margin-bottom: 16px;
        }

        .checkout-btn,
        .view-cart-btn,
        .continue-shopping-btn,
        .clear-cart-btn {
          width: 100%;
          padding: 14px;
          margin-bottom: 12px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .checkout-btn {
          background: var(--text-primary);
          color: white;
          border: none;
        }

        .checkout-btn:hover {
          background: var(--accent-color);
        }

        .view-cart-btn {
          background: white;
          border: 1px solid var(--border-color);
          color: var(--text-primary);
        }

        .view-cart-btn:hover {
          border-color: var(--text-primary);
        }

        .continue-shopping-btn {
          background: none;
          border: none;
          color: var(--text-secondary);
          text-decoration: underline;
        }

        .continue-shopping-btn:hover {
          color: var(--text-primary);
        }

        .clear-cart-btn {
          background: none;
          border: none;
          color: var(--text-light);
          font-size: 13px;
        }

        .clear-cart-btn:hover {
          color: var(--sale-color);
        }

        @media (max-width: 768px) {
          .cart-drawer {
            width: 100%;
          }

          .cart-item {
            gap: 12px;
          }

          .cart-item-image {
            width: 70px;
            height: 90px;
          }
        }

        @media (max-width: 425px) {
          .cart-drawer-header {
            padding: 16px;
          }

          .cart-drawer-content {
            padding: 16px;
          }

          .cart-item {
            flex-direction: column;
          }

          .cart-item-image {
            width: 100%;
            height: 200px;
          }

          .cart-item-actions {
            flex-direction: row;
            justify-content: space-between;
            width: 100%;
          }
        }
      `}</style>
    </>
  );
};

export default CartDrawer;
