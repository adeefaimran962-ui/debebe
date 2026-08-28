import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const NotFound = () => {
  return (
    <>
      <Header />
      <main className="not-found-page">
        <div className="container">
          <div className="not-found-content">
            <h1>404</h1>
            <h2>PAGE NOT FOUND</h2>
            <p>Sorry, we couldn't find the page you're looking for.</p>
            <div className="not-found-actions">
              <Link to="/" className="btn-primary">
                GO HOME
              </Link>
              <Link to="/shop" className="btn-secondary">
                SHOP PRODUCTS
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />

      <style jsx>{`
        .not-found-page {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: calc(100vh - 400px);
          padding: 48px 0;
        }

        .not-found-content {
          text-align: center;
          max-width: 500px;
        }

        .not-found-content h1 {
          font-size: 120px;
          font-weight: 400;
          margin: 0 0 16px;
          color: var(--accent-color);
        }

        .not-found-content h2 {
          font-size: 32px;
          font-weight: 500;
          margin: 0 0 16px;
        }

        .not-found-content p {
          color: var(--text-secondary);
          font-size: 16px;
          margin: 0 0 32px;
        }

        .not-found-actions {
          display: flex;
          gap: 16px;
          justify-content: center;
        }

        .btn-primary,
        .btn-secondary {
          display: inline-block;
          padding: 16px 32px;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          transition: background 0.3s ease;
        }

        .btn-primary {
          background: var(--text-primary);
          color: white;
        }

        .btn-primary:hover {
          background: var(--accent-color);
        }

        .btn-secondary {
          background: white;
          color: var(--text-primary);
          border: 1px solid var(--border-color);
        }

        .btn-secondary:hover {
          border-color: var(--text-primary);
        }

        @media (max-width: 768px) {
          .not-found-page {
            padding: 32px 0;
            min-height: calc(100vh - 300px);
          }

          .not-found-content h1 {
            font-size: 80px;
          }

          .not-found-content h2 {
            font-size: 24px;
          }

          .not-found-actions {
            flex-direction: column;
          }

          .btn-primary,
          .btn-secondary {
            width: 100%;
          }
        }
      `}</style>
    </>
  );
};

export default NotFound;
