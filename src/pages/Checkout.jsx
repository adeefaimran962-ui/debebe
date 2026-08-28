import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Checkout = () => {
  return (
    <>
      <Header />
      <main className="checkout-page">
        <div className="container">
          <div className="checkout-content">
            <h1>CHECKOUT</h1>
            <p className="checkout-message">Checkout experience coming soon.</p>
            <Link to="/cart" className="btn-primary">
              Back to Cart
            </Link>
          </div>
        </div>
      </main>
      <Footer />

      <style jsx>{`
        .checkout-page {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 60vh;
        }

        .checkout-content {
          text-align: center;
          padding: 48px;
        }

        .checkout-content h1 {
          font-size: 36px;
          font-weight: 400;
          margin: 0 0 16px;
        }

        .checkout-message {
          color: var(--text-secondary);
          font-size: 18px;
          margin-bottom: 32px;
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
      `}</style>
    </>
  );
};

export default Checkout;
