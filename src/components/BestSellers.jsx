import { useState } from 'react';
import ProductCard from './ProductCard';
import { products } from '../data/products';

const BestSellers = () => {
  const [activeFilter, setActiveFilter] = useState('ALL');

  const filteredProducts = products.filter(product => {
    if (!product.isBestSeller) return false;
    if (activeFilter === 'ALL') {
      return product.category === 'Baby' || product.category === 'Boys' || product.category === 'Girls';
    }
    return product.category === activeFilter;
  });

  const filters = ['ALL', 'BABY', 'BOYS', 'GIRLS'];

  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">Best Sellers</h2>
        <p className="section-subtitle">Our Most-Loved Picks</p>

        <div className="filter-tabs">
          {filters.map(filter => (
            <button
              key={filter}
              className={`filter-tab ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <style jsx>{`
        .filter-tabs {
          display: flex;
          justify-content: center;
          gap: 8px;
          margin-bottom: 40px;
          flex-wrap: wrap;
        }

        .filter-tab {
          padding: 12px 28px;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 1px;
          text-transform: uppercase;
          border: 1px solid var(--border-color);
          background: transparent;
          color: var(--text-primary);
          transition: all 0.3s ease;
        }

        .filter-tab:hover {
          border-color: var(--text-primary);
        }

        .filter-tab.active {
          background: var(--text-primary);
          color: white;
          border-color: var(--text-primary);
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        @media (max-width: 1280px) {
          .products-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
          }
        }

        @media (max-width: 768px) {
          .products-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
          }

          .filter-tabs {
            gap: 6px;
          }

          .filter-tab {
            padding: 10px 20px;
            font-size: 12px;
          }
        }

        @media (max-width: 425px) {
          .products-grid {
            gap: 12px;
          }

          .filter-tab {
            padding: 8px 16px;
            font-size: 11px;
          }
        }
      `}</style>
    </section>
  );
};

export default BestSellers;
