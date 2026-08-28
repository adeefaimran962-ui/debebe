import { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProductCard from './ProductCard';
import { products } from '../data/products';

const SearchOverlay = ({ isOpen, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSearchResults([]);
      return;
    }

    const query = searchQuery.toLowerCase();
    const results = products.filter(product => 
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query)
    );
    setSearchResults(results);
  }, [searchQuery]);

  const handleProductClick = (productId) => {
    onClose();
    navigate(`/product/${productId}`);
  };

  const handleClear = () => {
    setSearchQuery('');
    setSearchResults([]);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="search-overlay-backdrop" onClick={onClose} />
      <div className="search-overlay">
        <div className="search-container">
          <div className="search-header">
            <div className="search-input-wrapper">
              <Search size={20} className="search-icon" />
              <input
                ref={inputRef}
                type="text"
                placeholder="SEARCH PRODUCTS"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              {searchQuery && (
                <button onClick={handleClear} className="clear-btn" aria-label="Clear search">
                  <X size={16} />
                </button>
              )}
            </div>
            <button onClick={onClose} className="close-btn" aria-label="Close search">
              <X size={24} />
            </button>
          </div>

          {searchQuery && (
            <div className="search-results">
              {searchResults.length > 0 ? (
                <>
                  <p className="results-title">SEARCH RESULTS FOR: "{searchQuery}"</p>
                  <div className="results-grid">
                    {searchResults.map(product => (
                      <div key={product.id} onClick={() => handleProductClick(product.id)}>
                        <ProductCard product={product} />
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="no-results">
                  <p>NO PRODUCTS FOUND</p>
                  <p>Try another search or explore our categories.</p>
                  <button onClick={() => { onClose(); navigate('/shop'); }} className="btn-primary">
                    View All Products
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .search-overlay-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 2000;
          animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .search-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 2001;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding-top: 100px;
          animation: slideDown 0.3s ease;
        }

        @keyframes slideDown {
          from { transform: translateY(-100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        .search-container {
          width: 100%;
          max-width: 800px;
          background: white;
          padding: 32px;
          max-height: calc(100vh - 200px);
          overflow-y: auto;
        }

        .search-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 32px;
        }

        .search-input-wrapper {
          flex: 1;
          display: flex;
          align-items: center;
          border-bottom: 2px solid var(--border-color);
          padding: 12px 0;
        }

        .search-input-wrapper:focus-within {
          border-color: var(--text-primary);
        }

        .search-icon {
          color: var(--text-secondary);
          margin-right: 12px;
        }

        .search-input {
          flex: 1;
          border: none;
          outline: none;
          font-size: 18px;
          font-weight: 500;
          background: none;
        }

        .search-input::placeholder {
          color: var(--text-light);
          font-weight: 400;
        }

        .clear-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-secondary);
          padding: 4px;
          transition: color 0.3s ease;
        }

        .clear-btn:hover {
          color: var(--text-primary);
        }

        .close-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-secondary);
          padding: 8px;
          transition: color 0.3s ease;
        }

        .close-btn:hover {
          color: var(--text-primary);
        }

        .search-results {
          margin-top: 24px;
        }

        .results-title {
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: var(--text-secondary);
          margin-bottom: 24px;
        }

        .results-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        .results-grid > div {
          cursor: pointer;
        }

        .no-results {
          text-align: center;
          padding: 48px 24px;
        }

        .no-results p {
          color: var(--text-secondary);
          margin-bottom: 8px;
        }

        .no-results p:first-child {
          font-size: 18px;
          font-weight: 500;
          color: var(--text-primary);
          margin-bottom: 16px;
        }

        .btn-primary {
          display: inline-block;
          padding: 14px 28px;
          background: var(--text-primary);
          color: white;
          border: none;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.3s ease;
          margin-top: 24px;
        }

        .btn-primary:hover {
          background: var(--accent-color);
        }

        @media (max-width: 1024px) {
          .results-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 768px) {
          .search-overlay {
            padding-top: 0;
            align-items: center;
          }

          .search-container {
            width: 100%;
            height: 100%;
            max-height: 100vh;
            padding: 24px;
            border-radius: 0;
          }

          .results-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 425px) {
          .results-grid {
            grid-template-columns: 1fr;
          }

          .search-input {
            font-size: 16px;
          }
        }
      `}</style>
    </>
  );
};

export default SearchOverlay;
