import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const NewIn = () => {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [sortBy, setSortBy] = useState('Featured');

  const categories = ['ALL', 'BABY', 'BOYS', 'GIRLS', 'SHOES', 'ACCESSORIES', 'TOYS'];

  const filteredProducts = products.filter(product => {
    if (selectedCategory === 'ALL') return product.isNew;
    return product.category === selectedCategory && product.isNew;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'Price: Low to High':
        return a.price - b.price;
      case 'Price: High to Low':
        return b.price - a.price;
      case 'Name: A-Z':
        return a.name.localeCompare(b.name);
      case 'Newest':
        return b.id - a.id;
      default:
        return 0;
    }
  });

  return (
    <>
      <Header />
      <main className="new-in-page">
        <div className="container">
          <h1 className="page-title">NEW IN</h1>
          <p className="page-subtitle">Discover the latest styles for little ones.</p>

          <div className="filters-bar">
            <div className="category-filters">
              {categories.map(category => (
                <button
                  key={category}
                  className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="sort-wrapper">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option>Featured</option>
                <option>Newest</option>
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
        .new-in-page {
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

        .filters-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 32px;
          padding-bottom: 24px;
          border-bottom: 1px solid var(--border-color);
        }

        .category-filters {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .filter-btn {
          padding: 10px 20px;
          background: white;
          border: 1px solid var(--border-color);
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .filter-btn:hover {
          border-color: var(--text-primary);
        }

        .filter-btn.active {
          background: var(--text-primary);
          color: white;
          border-color: var(--text-primary);
        }

        .sort-wrapper {
          display: flex;
          align-items: center;
          gap: 12px;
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
          .new-in-page {
            padding: 32px 0;
          }

          .page-title {
            font-size: 28px;
          }

          .filters-bar {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
          }

          .category-filters {
            width: 100%;
            overflow-x: auto;
            padding-bottom: 8px;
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

export default NewIn;
