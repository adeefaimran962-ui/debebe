import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { useShop } from '../context/ShopContext';

const Wishlist = () => {
  const { wishlist } = useShop();
  const wishlistProducts = products.filter(product => wishlist.includes(product.id));

  return (
    <>
      <Header />
      <main className="wishlist-page">
        <div className="container">
          <nav className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Wishlist</span>
          </nav>

          <h1 className="page-title">WISHLIST</h1>

          {wishlistProducts.length === 0 ? (
            <div className="empty-wishlist">
              <h2>YOUR WISHLIST IS EMPTY</h2>
              <p>Save your favorite pieces here and find them whenever you're ready.</p>
              <Link to="/shop" className="btn-primary">
                Explore Products
              </Link>
            </div>
          ) : (
            <div className="wishlist-grid">
              {wishlistProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />

      <style jsx>{`
        .wishlist-page {
          flex: 1;
          padding: 48px 0;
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
          margin: 0 0 48px;
        }

        .empty-wishlist {
          text-align: center;
          padding: 80px 24px;
        }

        .empty-wishlist h2 {
          font-size: 28px;
          margin-bottom: 16px;
        }

        .empty-wishlist p {
          color: var(--text-secondary);
          margin-bottom: 32px;
          font-size: 16px;
        }

        .btn-primary {
          display: inline-block;
          padding: 16px 32px;
          background: var(--text-primary);
          color: white;
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
          transition: background 0.3s ease;
        }

        .btn-primary:hover {
          background: var(--accent-color);
        }

        .wishlist-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        @media (max-width: 1024px) {
          .wishlist-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 768px) {
          .wishlist-page {
            padding: 32px 0;
          }

          .page-title {
            font-size: 28px;
          }

          .wishlist-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 425px) {
          .wishlist-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
};

export default Wishlist;
