import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';
import { products } from '../data/products';

const NewIn = () => {
  const newProducts = products.filter(p => p.isNew).slice(0, 4);

  return (
    <section className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <h2 className="section-title">New In</h2>
        <p className="section-subtitle">Latest children's fashion products</p>

        <div className="products-grid">
          {newProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="view-all-container">
          <Link to="/shop" className="btn-secondary">
            View All
          </Link>
        </div>
      </div>

      <style jsx>{`
        .products-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          margin-bottom: 48px;
        }

        .view-all-container {
          text-align: center;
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
        }
      `}</style>
    </section>
  );
};

export default NewIn;
