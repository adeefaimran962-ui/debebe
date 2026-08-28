import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const BestSellers = () => {
  const [selectedTab, setSelectedTab] = useState('ALL');
  const [sortBy, setSortBy] = useState('Featured');

  const tabs = ['ALL', 'BABY', 'BOYS', 'GIRLS'];

  const filteredProducts = products.filter(product => {
    if (!product.isBestSeller) return false;
    
    if (selectedTab === 'ALL') {
      return product.category === 'Baby' || product.category === 'Boys' || product.category === 'Girls';
    }
    
    return product.category === selectedTab;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'Price: Low to High':
        return a.price - b.price;
      case 'Price: High to Low':
        return b.price - a.price;
      case 'Name: A-Z':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  return (
    <>
      <Header />
      <main className="best-sellers-page">
        <div className="container">
          <h1 className="page-title">BEST SELLERS</h1>
          <p className="page-subtitle">Discover the pieces everyone loves.</p>

          <div className="tabs-bar">
            {tabs.map(tab => (
              <button
                key={tab}
                className={`tab-btn ${selectedTab === tab ? 'active' : ''}`}
                onClick={() => setSelectedTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="filters-bar">
            <div className="sort-wrapper">
              <label>SORT BY:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option>Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Name: A-Z</option>
              </select>
            </div>
          </div>

          {sortedProducts.length === 0 ? (
            <div className="empty-state">
              <h2>No products found</h2>
              <p>Try selecting a different category.</p>
            </div>
          ) : (
            <div className="products-grid">
              {sortedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />

      <style jsx>{`
        .best-sellers-page {
          flex: 1;
          padding: 48px 0;
        }

        .page-title {
          font-size: 36px;
          font-weight: 400;
          margin: 0 0 8px;
        }

        .page-subtitle {
          color: var(--text-secondary);
          font-size: 16px;
          margin: 0 0 32px;
        }

        .tabs-bar {
          display: flex;
          gap: 8px;
          margin-bottom: 24px;
          padding-bottom: 24px;
          border-bottom: 1px solid var(--border-color);
        }

        .tab-btn {
          padding: 12px 24px;
          background: white;
          border: 1px solid var(--border-color);
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .tab-btn:hover {
          border-color: var(--text-primary);
        }

        .tab-btn.active {
          background: var(--text-primary);
          color: white;
          border-color: var(--text-primary);
        }

        .filters-bar {
          display: flex;
          justify-content: flex-end;
          align-items: center;
          margin-bottom: 32px;
        }

        .sort-wrapper {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .sort-wrapper label {
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
        }

        .sort-select {
          padding: 10px 16px;
          border: 1px solid var(--border-color);
          background: white;
          font-size: 14px;
          cursor: pointer;
          min-width: 180px;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        .empty-state {
          text-align: center;
          padding: 80px 24px;
        }

        .empty-state h2 {
          font-size: 24px;
          margin-bottom: 8px;
        }

        .empty-state p {
          color: var(--text-secondary);
        }

        @media (max-width: 1024px) {
          .products-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 768px) {
          .best-sellers-page {
            padding: 32px 0;
          }

          .page-title {
            font-size: 28px;
          }

          .tabs-bar {
            overflow-x: auto;
            padding-bottom: 16px;
          }

          .filters-bar {
            justify-content: flex-start;
          }

          .sort-wrapper {
            width: 100%;
          }

          .sort-select {
            width: 100%;
          }

          .products-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 425px) {
          .products-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
};

export default BestSellers;
