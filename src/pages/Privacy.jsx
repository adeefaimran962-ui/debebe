import Header from '../components/Header';
import Footer from '../components/Footer';

const Privacy = () => {
  return (
    <>
      <Header />
      <main className="privacy-page">
        <div className="container">
          <h1 className="page-title">PRIVACY POLICY</h1>
          <p className="page-subtitle">Last updated: August 2026</p>

          <section className="privacy-section">
            <h2>Information We Collect</h2>
            <p>We collect information you provide directly to us, such as when you create an account, make a purchase, or contact us. This may include your name, email address, shipping address, payment information, and other details necessary to provide our services.</p>
          </section>

          <section className="privacy-section">
            <h2>How We Use Information</h2>
            <p>We use the information we collect to process your orders, communicate with you about your purchases, provide customer support, improve our products and services, and personalize your shopping experience. We do not sell your personal information to third parties.</p>
          </section>

          <section className="privacy-section">
            <h2>Cookies</h2>
            <p>We use cookies and similar technologies to enhance your browsing experience, remember your preferences, and analyze site traffic. You can control cookie settings through your browser preferences. Disabling cookies may affect certain features of our website.</p>
          </section>

          <section className="privacy-section">
            <h2>Data Protection</h2>
            <p>We implement appropriate security measures to protect your personal information against unauthorized access, alteration, or destruction. However, no method of transmission over the internet is completely secure, and we cannot guarantee absolute security.</p>
          </section>

          <section className="privacy-section">
            <h2>Third-Party Services</h2>
            <p>We may use third-party service providers to assist us in operating our website, processing payments, and shipping orders. These service providers have access to your personal information only to perform specific tasks on our behalf and are obligated to keep it confidential.</p>
          </section>

          <section className="privacy-section">
            <h2>Contact</h2>
            <p>If you have questions about this Privacy Policy or our data practices, please contact us at hello@debebe.com. We will respond to your inquiries within a reasonable timeframe.</p>
          </section>

          <section className="disclaimer">
            <p><strong>Disclaimer:</strong> This is a demo website for demonstration purposes only. This privacy policy is a placeholder and does not represent actual legal compliance. For a real e-commerce website, consult with legal professionals to ensure proper privacy policy implementation.</p>
          </section>
        </div>
      </main>
      <Footer />

      <style jsx>{`
        .privacy-page {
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

        .privacy-section {
          margin-bottom: 32px;
          padding-bottom: 32px;
          border-bottom: 1px solid var(--border-color);
        }

        .privacy-section:last-of-type {
          border-bottom: none;
        }

        .privacy-section h2 {
          font-size: 20px;
          font-weight: 500;
          margin: 0 0 16px;
        }

        .privacy-section p {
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
          .privacy-page {
            padding: 32px 0;
          }

          .page-title {
            font-size: 28px;
          }

          .privacy-section {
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

export default Privacy;
