import Header from '../components/Header';
import Footer from '../components/Footer';

const Terms = () => {
  return (
    <>
      <Header />
      <main className="terms-page">
        <div className="container">
          <h1 className="page-title">TERMS OF SERVICE</h1>
          <p className="page-subtitle">Last updated: August 2026</p>

          <section className="terms-section">
            <h2>Orders</h2>
            <p>All orders are subject to acceptance and availability. We reserve the right to refuse or cancel any order for any reason, including but not limited to product availability, errors in pricing, or suspected fraud.</p>
          </section>

          <section className="terms-section">
            <h2>Pricing</h2>
            <p>All prices are listed in US Dollars and are subject to change without notice. We strive to provide accurate pricing, but errors may occur. If an error is discovered, we will notify you and give you the option to cancel or proceed with the corrected price.</p>
          </section>

          <section className="terms-section">
            <h2>Payments</h2>
            <p>We accept major credit cards, PayPal, and Apple Pay. Payment is required at the time of purchase. By providing payment information, you represent that you are authorized to use the payment method and that the information is accurate.</p>
          </section>

          <section className="terms-section">
            <h2>Shipping</h2>
            <p>Shipping times and costs are estimates and are not guaranteed. We are not responsible for shipping delays caused by factors outside our control, including weather, carrier delays, or customs processing for international orders.</p>
          </section>

          <section className="terms-section">
            <h2>Returns</h2>
            <p>Our return policy allows returns within 30 days of purchase. Items must be unworn, unwashed, and in original packaging. Please refer to our Returns page for detailed information about the return process.</p>
          </section>

          <section className="terms-section">
            <h2>Account Use</h2>
            <p>You are responsible for maintaining the confidentiality of your account information and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account.</p>
          </section>

          <section className="terms-section">
            <h2>Changes to Terms</h2>
            <p>We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting. Your continued use of the website after changes constitutes acceptance of the updated terms.</p>
          </section>

          <section className="terms-section">
            <h2>Contact</h2>
            <p>If you have questions about these Terms of Service, please contact us at hello@debebe.com.</p>
          </section>

          <section className="disclaimer">
            <p><strong>Disclaimer:</strong> This is a demo website for demonstration purposes only. These terms of service are a placeholder and do not represent actual legal terms. For a real e-commerce website, consult with legal professionals to ensure proper terms implementation.</p>
          </section>
        </div>
      </main>
      <Footer />

      <style jsx>{`
        .terms-page {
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
          font-size: 14px;
          margin: 0 0 48px;
        }

        .terms-section {
          margin-bottom: 32px;
          padding-bottom: 32px;
          border-bottom: 1px solid var(--border-color);
        }

        .terms-section:last-of-type {
          border-bottom: none;
        }

        .terms-section h2 {
          font-size: 20px;
          font-weight: 500;
          margin: 0 0 16px;
        }

        .terms-section p {
          color: var(--text-secondary);
          line-height: 1.8;
          margin: 0;
        }

        .disclaimer {
          background: var(--bg-secondary);
          padding: 24px;
          border-radius: 4px;
          margin-top: 48px;
        }

        .disclaimer p {
          color: var(--text-secondary);
          line-height: 1.6;
          margin: 0;
          font-size: 14px;
        }

        .disclaimer strong {
          color: var(--text-primary);
        }

        @media (max-width: 768px) {
          .terms-page {
            padding: 32px 0;
          }

          .page-title {
            font-size: 28px;
          }

          .terms-section {
            margin-bottom: 24px;
            padding-bottom: 24px;
          }

          .disclaimer {
            padding: 16px;
          }
        }
      `}</style>
    </>
  );
};

export default Terms;
