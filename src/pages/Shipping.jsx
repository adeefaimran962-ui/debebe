import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Truck, Clock, Package, Globe } from 'lucide-react';

const Shipping = () => {
  return (
    <>
      <Header />
      <main className="shipping-page">
        <div className="container">
          <h1 className="page-title">SHIPPING INFORMATION</h1>
          <p className="page-subtitle">Everything you need to know about shipping your order.</p>

          <div className="shipping-grid">
            <div className="shipping-card">
              <Truck size={32} className="card-icon" />
              <h2>Shipping Methods</h2>
              <p>We offer several shipping options to meet your needs:</p>
              <ul>
                <li><strong>Standard Shipping:</strong> 5-7 business days</li>
                <li><strong>Express Shipping:</strong> 2-3 business days</li>
                <li><strong>Same Day Shipping:</strong> Available for orders before 12pm EST</li>
              </ul>
            </div>

            <div className="shipping-card">
              <Clock size={32} className="card-icon" />
              <h2>Processing Time</h2>
              <p>Orders are typically processed within 1-2 business days. During peak seasons, processing may take up to 3 business days. You will receive a confirmation email once your order ships.</p>
            </div>

            <div className="shipping-card">
              <Package size={32} className="card-icon" />
              <h2>Delivery Time</h2>
              <p>Delivery times vary based on your location and selected shipping method. Standard shipping to most US locations takes 5-7 business days from the ship date.</p>
            </div>

            <div className="shipping-card">
              <Globe size={32} className="card-icon" />
              <h2>International Shipping</h2>
              <p>We ship to select international destinations. International shipping times vary by country and typically take 7-14 business days. Additional customs fees may apply.</p>
            </div>
          </div>

          <section className="shipping-details">
            <h2>Shipping Costs</h2>
            <div className="cost-table">
              <div className="cost-row">
                <span>Standard Shipping</span>
                <span>Free on orders over $50</span>
              </div>
              <div className="cost-row">
                <span>Standard Shipping (under $50)</span>
                <span>$5.99</span>
              </div>
              <div className="cost-row">
                <span>Express Shipping</span>
                <span>$12.99</span>
              </div>
              <div className="cost-row">
                <span>Same Day Shipping</span>
                <span>$19.99</span>
              </div>
            </div>
          </section>

          <section className="contact-cta">
            <h2>Need Help?</h2>
            <p>If you have questions about shipping, our team is here to assist you.</p>
            <Link to="/contact" className="btn-primary">
              CONTACT US
            </Link>
          </section>
        </div>
      </main>
      <Footer />

      <style jsx>{`
        .shipping-page {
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

        .shipping-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
          margin-bottom: 48px;
        }

        .shipping-card {
          background: white;
          border: 1px solid var(--border-color);
          padding: 32px;
        }

        .card-icon {
          color: var(--accent-color);
          margin-bottom: 16px;
        }

        .shipping-card h2 {
          font-size: 20px;
          font-weight: 500;
          margin: 0 0 12px;
        }

        .shipping-card p {
          color: var(--text-secondary);
          line-height: 1.6;
          margin: 0 0 12px;
        }

        .shipping-card ul {
          margin: 12px 0 0;
          padding-left: 20px;
        }

        .shipping-card li {
          color: var(--text-secondary);
          margin-bottom: 8px;
          line-height: 1.6;
        }

        .shipping-details {
          background: var(--bg-secondary);
          padding: 32px;
          margin-bottom: 48px;
        }

        .shipping-details h2 {
          font-size: 24px;
          font-weight: 500;
          margin: 0 0 24px;
        }

        .cost-table {
          max-width: 500px;
        }

        .cost-row {
          display: flex;
          justify-content: space-between;
          padding: 16px 0;
          border-bottom: 1px solid var(--border-color);
        }

        .cost-row:last-child {
          border-bottom: none;
        }

        .cost-row span:first-child {
          font-weight: 500;
        }

        .cost-row span:last-child {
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
          .shipping-page {
            padding: 32px 0;
          }

          .page-title {
            font-size: 28px;
          }

          .shipping-grid {
            grid-template-columns: 1fr;
          }

          .shipping-card {
            padding: 24px;
          }

          .shipping-details,
          .contact-cta {
            padding: 24px;
          }
        }
      `}</style>
    </>
  );
};

export default Shipping;
