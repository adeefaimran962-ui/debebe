import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ImageWithFallback from '../components/ImageWithFallback';
import { useShop } from '../context/ShopContext';

const Cart = () => {
  const { 
    cartItems, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    cartItemCount, 
    subtotal 
  } = useShop();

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

  return (
    <>
      <Header />
      <main className="cart-page">
        <div className="container">
          {/* Page Header */}
          <div className="cart-header">
            <nav className="breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Cart</span>
            </nav>
            <h1 className="page-title">SHOPPING CART</h1>
            <p className="item-count">{cartItemCount} Items</p>
          </div>

          {cartItems.length === 0 ? (
            <div className="empty-cart-page">
              <h2>Your Cart is Empty</h2>
              <p>Looks like you haven't added anything yet.</p>
              <Link to="/shop" className="btn-primary">
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="cart-content">
              {/* Cart Items Table - Desktop */}
              <div className="cart-items-section">
                <div className="cart-table">
                  <div className="cart-table-header">
                    <span>Product</span>
                    <span>Price</span>
                    <span>Quantity</span>
                    <span>Total</span>
                    <span></span>
                  </div>
                  {cartItems.map((item) => {
                    const variantKey = `${item.id}-${item.selectedSize || ''}-${item.selectedColor || ''}`;
                    const itemTotal = item.price * item.quantity;
                    return (
                      <div key={variantKey} className="cart-table-row">
                        <div className="cart-product-cell">
                          <ImageWithFallback src={item.image} alt={item.name} />
                          <div className="cart-product-info">
                            <h4>{item.name}</h4>
                            {item.selectedSize && (
                              <span className="variant">Size: {item.selectedSize}</span>
                            )}
                            {item.selectedColor && (
                              <span className="variant">Color: {item.selectedColor}</span>
                            )}
                          </div>
                        </div>
                        <span className="cart-price-cell">${item.price.toFixed(2)}</span>
                        <div className="cart-quantity-cell">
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
                        </div>
                        <span className="cart-total-cell">${itemTotal.toFixed(2)}</span>
                        <button 
                          onClick={() => handleRemove(item)}
                          className="cart-remove-btn"
                          aria-label="Remove item"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Mobile Cart Cards */}
                <div className="mobile-cart-items">
                  {cartItems.map((item) => {
                    const variantKey = `${item.id}-${item.selectedSize || ''}-${item.selectedColor || ''}`;
                    const itemTotal = item.price * item.quantity;
                    return (
                      <div key={variantKey} className="mobile-cart-item">
                        <ImageWithFallback src={item.image} alt={item.name} />
                        <div className="mobile-cart-item-info">
                          <h4>{item.name}</h4>
                          {item.selectedSize && (
                            <span className="variant">Size: {item.selectedSize}</span>
                          )}
                          {item.selectedColor && (
                            <span className="variant">Color: {item.selectedColor}</span>
                          )}
                          <span className="price">${item.price.toFixed(2)}</span>
                        </div>
                        <div className="mobile-cart-item-actions">
                          <div className="quantity-controls">
                            <button 
                              onClick={() => handleQuantityChange(item, -1)}
                              disabled={item.quantity <= 1}
                            >
                              <Minus size={16} />
                            </button>
                            <span>{item.quantity}</span>
                            <button onClick={() => handleQuantityChange(item, 1)}>
                              <Plus size={16} />
                            </button>
                          </div>
                          <span className="item-total">${itemTotal.toFixed(2)}</span>
                          <button onClick={() => handleRemove(item)} className="remove-btn">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <button onClick={handleClearCart} className="clear-cart-btn">
                  Clear Cart
                </button>
              </div>

              {/* Order Summary */}
              <div className="order-summary">
                <h2>Order Summary</h2>
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping</span>
                  <span>Calculated at checkout</span>
                </div>
                <div className="summary-row total">
                  <span>Total</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <Link to="/checkout" className="btn-primary checkout-btn">
                  Proceed to Checkout
                </Link>
                <Link to="/shop" className="btn-secondary continue-shopping-btn">
                  Continue Shopping
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />

      <style jsx>{`
        .cart-page {
          flex: 1;
          padding: 48px 0;
        }

        .cart-header {
          margin-bottom: 48px;
        }

        .breadcrumb {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          color: var(--text-secondary);
          margin-bottom: 16px;
        }

        .breadcrumb a {
          color: var(--text-secondary);
        }

        .breadcrumb a:hover {
          color: var(--text-primary);
        }

        .page-title {
          font-size: 36px;
          font-weight: 400;
          margin: 0 0 8px;
        }

        .item-count {
          color: var(--text-secondary);
          font-size: 16px;
        }

        .empty-cart-page {
          text-align: center;
          padding: 80px 24px;
        }

        .empty-cart-page h2 {
          font-size: 28px;
          margin-bottom: 16px;
        }

        .empty-cart-page p {
          color: var(--text-secondary);
          margin-bottom: 32px;
        }

        .cart-content {
          display: grid;
          grid-template-columns: 1fr 380px;
          gap: 48px;
        }

        .cart-items-section {
          display: flex;
          flex-direction: column;
        }

        .cart-table {
          display: flex;
          flex-direction: column;
          margin-bottom: 24px;
        }

        .cart-table-header {
          display: grid;
          grid-template-columns: 3fr 1fr 1fr 1fr 50px;
          gap: 16px;
          padding: 16px;
          border-bottom: 1px solid var(--border-color);
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .cart-table-row {
          display: grid;
          grid-template-columns: 3fr 1fr 1fr 1fr 50px;
          gap: 16px;
          padding: 24px 16px;
          border-bottom: 1px solid var(--border-color);
          align-items: center;
        }

        .cart-product-cell {
          display: flex;
          gap: 16px;
          align-items: center;
        }

        .cart-product-cell img {
          width: 80px;
          height: 100px;
          object-fit: cover;
        }

        .cart-product-info h4 {
          font-size: 14px;
          font-weight: 500;
          margin: 0 0 8px;
        }

        .variant {
          font-size: 12px;
          color: var(--text-secondary);
          display: block;
          margin-bottom: 4px;
        }

        .cart-price-cell,
        .cart-total-cell {
          font-size: 16px;
          font-weight: 500;
        }

        .cart-quantity-cell .quantity-controls {
          display: flex;
          align-items: center;
          border: 1px solid var(--border-color);
          width: fit-content;
        }

        .quantity-controls button {
          width: 36px;
          height: 36px;
          background: white;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .quantity-controls button:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        .quantity-controls span {
          width: 44px;
          text-align: center;
        }

        .cart-remove-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-secondary);
          padding: 8px;
          transition: color 0.3s ease;
        }

        .cart-remove-btn:hover {
          color: var(--sale-color);
        }

        .mobile-cart-items {
          display: none;
        }

        .clear-cart-btn {
          align-self: flex-start;
          padding: 12px 24px;
          background: none;
          border: none;
          color: var(--text-light);
          font-size: 14px;
          cursor: pointer;
          transition: color 0.3s ease;
        }

        .clear-cart-btn:hover {
          color: var(--sale-color);
        }

        .order-summary {
          background: var(--bg-secondary);
          padding: 32px;
          height: fit-content;
        }

        .order-summary h2 {
          font-size: 18px;
          font-weight: 500;
          margin: 0 0 24px;
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          padding: 12px 0;
          border-bottom: 1px solid var(--border-color);
        }

        .summary-row.total {
          font-size: 18px;
          font-weight: 600;
          border-bottom: none;
          margin-top: 8px;
          padding-top: 16px;
        }

        .checkout-btn,
        .continue-shopping-btn {
          display: block;
          width: 100%;
          padding: 16px;
          margin-top: 24px;
          text-align: center;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .checkout-btn {
          background: var(--text-primary);
          color: white;
          border: none;
          text-decoration: none;
        }

        .checkout-btn:hover {
          background: var(--accent-color);
        }

        .continue-shopping-btn {
          background: white;
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          text-decoration: none;
        }

        .continue-shopping-btn:hover {
          border-color: var(--text-primary);
        }

        @media (max-width: 1024px) {
          .cart-content {
            grid-template-columns: 1fr;
          }

          .order-summary {
            order: -1;
          }
        }

        @media (max-width: 768px) {
          .cart-page {
            padding: 32px 0;
          }

          .page-title {
            font-size: 28px;
          }

          .cart-table {
            display: none;
          }

          .mobile-cart-items {
            display: flex;
            flex-direction: column;
            gap: 16px;
            margin-bottom: 24px;
          }

          .mobile-cart-item {
            display: grid;
            grid-template-columns: 80px 1fr;
            gap: 16px;
            padding: 16px;
            background: var(--bg-secondary);
            border-radius: 8px;
          }

          .mobile-cart-item img {
            width: 80px;
            height: 100px;
            object-fit: cover;
            grid-row: span 2;
          }

          .mobile-cart-item-info h4 {
            font-size: 14px;
            font-weight: 500;
            margin: 0 0 8px;
          }

          .mobile-cart-item-info .variant {
            font-size: 12px;
            color: var(--text-secondary);
            display: block;
            margin-bottom: 4px;
          }

          .mobile-cart-item-info .price {
            font-size: 16px;
            font-weight: 600;
          }

          .mobile-cart-item-actions {
            grid-column: 2;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
          }

          .mobile-cart-item-actions .quantity-controls {
            display: flex;
            align-items: center;
            border: 1px solid var(--border-color);
          }

          .mobile-cart-item-actions .quantity-controls button {
            width: 32px;
            height: 32px;
            background: white;
            border: none;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .mobile-cart-item-actions .quantity-controls span {
            width: 40px;
            text-align: center;
          }

          .mobile-cart-item-actions .item-total {
            font-weight: 600;
          }

          .mobile-cart-item-actions .remove-btn {
            background: none;
            border: none;
            cursor: pointer;
            color: var(--text-secondary);
          }
        }

        @media (max-width: 425px) {
          .mobile-cart-item {
            grid-template-columns: 1fr;
          }

          .mobile-cart-item img {
            grid-row: span 1;
            width: 100%;
            height: 200px;
          }

          .mobile-cart-item-actions {
            grid-column: 1;
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </>
  );
};

export default Cart;
