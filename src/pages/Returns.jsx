import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { RotateCcw, RefreshCw, CreditCard, XCircle } from 'lucide-react';

const Returns = () => {
  return (
    <>
      <Header />
      <main className="returns-page">
        <div className="container">
          <h1 className="page-title">RETURNS & EXCHANGES</h1>
          <p className="page-subtitle">Our hassle-free return policy for your peace of mind.</p>

          <div className="returns-grid">
            <div className="return-card">
              <RotateCcw size={32} className="card-icon" />
              <h2>Return Window</h2>
              <p>We accept returns within 30 days of purchase. Items must be unworn, unwashed, and in original packaging with all tags attached.</p>
            </div>

            <div className="return-card">
              <RefreshCw size={32} className="card-icon" />
              <h2>Exchange Process</h2>
              <p>To exchange an item, simply return your original purchase and place a new order for the desired size or color. We'll process your refund once we receive the returned item.</p>
            </div>

            <div className="return-card">
              <CreditCard size={32} className="card-icon" />
              <h2>Refund Process</h2>
              <p>Refunds are processed within 5-7 business days of receiving your return. The refund will be credited to the original payment method used for the purchase.</p>
            </div>

            <div className="return-card">
              <XCircle size={32} className="card-icon" />
              <h2>Non-Returnable Items</h2>
              <p>Items marked as final sale, personalized items, and intimate apparel cannot be returned. Please check product descriptions before purchasing.</p>
            </div>
          </div>

          <section className="return-steps">
            <h2>How to Return</h2>
            <ol>
              <li>Pack your item securely in its original packaging if possible</li>
              <li>Include your order number and reason for return</li>
              <li>Ship to our returns center using a trackable shipping method</li>
              <li>We'll email you once we receive and process your return</li>
              <li>Your refund will be processed within 5-7 business days</li>
            </ol>
          </section>

          <section className="return-conditions">
            <h2>Return Conditions</h2>
            <ul>
              <li>Items must be unworn, unwashed, and undamaged</li>
              <li>Original tags and packaging must be intact</li>
              <li>Proof of purchase (order number or receipt) required</li>
              <li>Returns must be initiated within 30 days of delivery</li>
              <li>Shipping costs are non-refundable unless the item is defective</li>
            </ul>
          </section>

          <section className="contact-cta">
            <h2>Need Help with a Return?</h2>
            <p>Our customer service team is here to assist you with any return or exchange questions.</p>
            <Link to="/contact" className="btn-primary">
              CONTACT SUPPORT
            </Link>
          </section>
        </div>
      </main>
      <Footer />

      <style jsx>{`
        .returns-page {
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
          margin: 0 0 48px;
        }

        .returns-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
          margin-bottom: 48px;
        }

        .return-card {
          background: white;
          border: 1px solid var(--border-color);
          padding: 32px;
        }

        .card-icon {
          color: var(--accent-color);
          margin-bottom: 16px;
        }

        .return-card h2 {
          font-size: 20px;
          font-weight: 500;
          margin: 0 0 12px;
        }

        .return-card p {
          color: var(--text-secondary);
          line-height: 1.6;
          margin: 0;
        }

        .return-steps,
        .return-conditions {
          background: var(--bg-secondary);
          padding: 32px;
          margin-bottom: 32px;
        }

        .return-steps h2,
        .return-conditions h2 {
          font-size: 24px;
          font-weight: 500;
          margin: 0 0 24px;
        }

        .return-steps ol {
          margin: 0;
          padding-left: 20px;
        }

        .return-steps li {
          margin-bottom: 12px;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        .return-conditions ul {
          margin: 0;
          padding-left: 20px;
        }

        .return-conditions li {
          margin-bottom: 8px;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        .contact-cta {
          text-align: center;
          padding: 48px 32px;
          background: var(--bg-secondary);
        }

        .contact-cta h2 {
          font-size: 24px;
          font-weight: 500;
          margin: 0 0 8px;
        }

        .contact-cta p {
          color: var(--text-secondary);
          margin: 0 0 24px;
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

        @media (max-width: 768px) {
          .returns-page {
            padding: 32px 0;
          }

          .page-title {
            font-size: 28px;
          }

          .returns-grid {
            grid-template-columns: 1fr;
          }

          .return-card {
            padding: 24px;
          }

          .return-steps,
          .return-conditions,
          .contact-cta {
            padding: 24px;
          }
        }
      `}</style>
    </>
  );
};

export default Returns;
