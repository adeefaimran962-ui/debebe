import { useState } from 'react';
import { X } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const QuickAddModal = ({ product, isOpen, onClose }) => {
  const { addToCart } = useShop();
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);

  const sizes = ['Newborn', '0-3M', '3-6M', '6-12M', '1-2Y', '2-4Y', '4-6Y', '6-8Y', '8-12Y'];
  const colors = ['White', 'Black', 'Pink', 'Blue', 'Beige', 'Green'];

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert('Please select size and color');
      return;
    }

    addToCart({
      ...product,
      selectedSize,
      selectedColor,
      quantity
    });

    onClose();
    setSelectedSize('');
    setSelectedColor('');
    setQuantity(1);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          <X size={24} />
        </button>

        <div className="modal-body">
          <div className="modal-image">
            <img src={product.image} alt={product.name} />
          </div>

          <div className="modal-details">
            <span className="modal-category">{product.category}</span>
            <h2 className="modal-title">{product.name}</h2>
            <div className="modal-price">
              <span className="current-price">${product.price.toFixed(2)}</span>
              {product.oldPrice && (
                <span className="old-price">${product.oldPrice.toFixed(2)}</span>
              )}
            </div>

            <div className="modal-option">
              <label htmlFor="size-select">Size *</label>
              <select 
                id="size-select"
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                required
              >
                <option value="">Select Size</option>
                {sizes.map(size => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
            </div>

            <div className="modal-option">
              <label htmlFor="color-select">Color *</label>
              <select 
                id="color-select"
                value={selectedColor}
                onChange={(e) => setSelectedColor(e.target.value)}
                required
              >
                <option value="">Select Color</option>
                {colors.map(color => (
                  <option key={color} value={color}>{color}</option>
                ))}
              </select>
            </div>

            <div className="modal-option">
              <label htmlFor="quantity-select">Quantity</label>
              <select 
                id="quantity-select"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value))}
              >
                {[1, 2, 3, 4, 5].map(num => (
                  <option key={num} value={num}>{num}</option>
                ))}
              </select>
            </div>

            <button className="btn-primary modal-add-btn" onClick={handleAddToCart}>
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
        }

        .modal-content {
          background: white;
          max-width: 900px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
        }

        .modal-close {
          position: absolute;
          top: 16px;
          right: 16px;
          width: 40px;
          height: 40px;
          background: white;
          border: 1px solid var(--border-color);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 10;
          transition: all 0.3s ease;
        }

        .modal-close:hover {
          background: var(--bg-secondary);
        }

        .modal-body {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0;
        }

        .modal-image {
          aspect-ratio: 3/4;
          background: var(--bg-secondary);
        }

        .modal-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .modal-details {
          padding: 48px;
          display: flex;
          flex-direction: column;
        }

        .modal-category {
          font-size: 12px;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 8px;
        }

        .modal-title {
          font-size: 28px;
          font-weight: 400;
          margin: 0 0 16px;
          line-height: 1.2;
        }

        .modal-price {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 32px;
        }

        .modal-price .current-price {
          font-size: 24px;
          font-weight: 600;
        }

        .modal-price .old-price {
          font-size: 18px;
          color: var(--text-light);
          text-decoration: line-through;
        }

        .modal-option {
          margin-bottom: 24px;
        }

        .modal-option label {
          display: block;
          font-size: 13px;
          font-weight: 500;
          margin-bottom: 8px;
          color: var(--text-primary);
        }

        .modal-option select {
          width: 100%;
          padding: 12px 16px;
          border: 1px solid var(--border-color);
          background: white;
          font-size: 14px;
          font-family: inherit;
          cursor: pointer;
        }

        .modal-option select:focus {
          outline: none;
          border-color: var(--text-primary);
        }

        .modal-add-btn {
          margin-top: auto;
          width: 100%;
        }

        @media (max-width: 768px) {
          .modal-body {
            grid-template-columns: 1fr;
          }

          .modal-image {
            aspect-ratio: 16/9;
          }

          .modal-details {
            padding: 32px 24px;
          }

          .modal-title {
            font-size: 24px;
          }
        }

        @media (max-width: 425px) {
          .modal-details {
            padding: 24px 16px;
          }

          .modal-title {
            font-size: 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default QuickAddModal;
