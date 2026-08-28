import { Heart, ShoppingBag } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import Toast from './Toast';
import ImageWithFallback from './ImageWithFallback';

const ProductCard = ({ product }) => {
  const { addToCart, isInWishlist, toggleWishlist } = useShop();
  const [toast, setToast] = useState(null);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    toggleWishlist(product.id);
    const message = isInWishlist(product.id) ? 'Removed from wishlist' : 'Added to wishlist';
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <>
      <Link to={`/product/${product.id}`} className="product-card-link">
        <div className="product-card">
          <div className="product-image-wrapper">
            <ImageWithFallback src={product.image} alt={product.name} className="product-image" />
            {product.isSale && <span className="badge sale">SALE</span>}
            {product.isNew && <span className="badge new">NEW</span>}
            <button 
              className={`wishlist-btn ${isInWishlist(product.id) ? 'active' : ''}`}
              aria-label="Add to wishlist"
              onClick={handleWishlist}
            >
              <Heart size={18} fill={isInWishlist(product.id) ? 'currentColor' : 'none'} />
            </button>
            <button 
              className="add-to-cart-btn"
              onClick={handleAddToCart}
              aria-label="Add to cart"
            >
              <ShoppingBag size={18} />
              Add to Cart
            </button>
          </div>
          <div className="product-info">
            <span className="product-category">{product.category}</span>
            <h3 className="product-name">{product.name}</h3>
            <div className="product-price">
              <span className="current-price">${product.price.toFixed(2)}</span>
              {product.oldPrice && (
                <span className="old-price">${product.oldPrice.toFixed(2)}</span>
              )}
            </div>
          </div>
        </div>
      </Link>

      <style jsx>{`
        .product-card-link {
          display: block;
          text-decoration: none;
        }

        .product-card {
          background: var(--bg-primary);
          border: 1px solid var(--border-color);
          transition: all 0.3s ease;
        }

        .product-card:hover {
          box-shadow: var(--shadow-md);
          transform: translateY(-4px);
        }

        .product-image-wrapper {
          position: relative;
          aspect-ratio: 3/4;
          overflow: hidden;
          background: var(--bg-secondary);
        }

        .product-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .product-card:hover .product-image {
          transform: scale(1.05);
        }

        .badge {
          position: absolute;
          top: 12px;
          left: 12px;
          padding: 6px 12px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          z-index: 2;
        }

        .badge.sale {
          background: var(--sale-color);
          color: white;
        }

        .badge.new {
          background: var(--text-primary);
          color: white;
          top: 12px;
          left: auto;
          right: 12px;
        }

        .wishlist-btn {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 36px;
          height: 36px;
          background: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transform: translateY(-10px);
          transition: all 0.3s ease;
          z-index: 3;
        }

        .product-card:hover .wishlist-btn {
          opacity: 1;
          transform: translateY(0);
        }

        .wishlist-btn:hover {
          background: var(--sale-color);
          color: white;
        }

        .add-to-cart-btn {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: var(--text-primary);
          color: white;
          padding: 14px;
          font-size: 13px;
          font-weight: 500;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          opacity: 0;
          transform: translateY(100%);
          transition: all 0.3s ease;
        }

        .product-card:hover .add-to-cart-btn {
          opacity: 1;
          transform: translateY(0);
        }

        .add-to-cart-btn:hover {
          background: var(--accent-color);
        }

        .product-info {
          padding: 16px;
        }

        .product-category {
          font-size: 12px;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 1px;
          display: block;
          margin-bottom: 4px;
        }

        .product-name {
          font-size: 15px;
          font-weight: 500;
          margin: 0 0 8px;
          line-height: 1.4;
          color: var(--text-primary);
        }

        .product-price {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .current-price {
          font-size: 16px;
          font-weight: 600;
          color: var(--text-primary);
        }

        .old-price {
          font-size: 14px;
          color: var(--text-light);
          text-decoration: line-through;
        }

        @media (max-width: 768px) {
          .wishlist-btn {
            opacity: 1;
            transform: translateY(0);
          }

          .add-to-cart-btn {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </>
  );
};

export default ProductCard;
