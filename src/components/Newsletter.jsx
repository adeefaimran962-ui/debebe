import { useState } from 'react';

const Newsletter = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you for subscribing with: ${email}`);
    setEmail('');
  };

  return (
    <section className="section">
      <div className="container">
        <div className="newsletter-content">
          <h2 className="section-title">Join Our Community</h2>
          <p className="newsletter-description">
            Get updates about new collections, special offers and more.
          </p>
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn-primary">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <style jsx>{`
        .newsletter-content {
          max-width: 600px;
          margin: 0 auto;
          text-align: center;
        }

        .newsletter-description {
          font-size: 16px;
          color: var(--text-secondary);
          margin-bottom: 32px;
        }

        .newsletter-form {
          display: flex;
          gap: 12px;
          max-width: 500px;
          margin: 0 auto;
        }

        .newsletter-form input {
          flex: 1;
          padding: 14px 20px;
          font-size: 15px;
          border: 1px solid var(--border-color);
          font-family: inherit;
          outline: none;
          transition: border-color 0.3s ease;
        }

        .newsletter-form input:focus {
          border-color: var(--text-primary);
        }

        .newsletter-form button {
          white-space: nowrap;
        }

        @media (max-width: 768px) {
          .newsletter-form {
            flex-direction: column;
          }

          .newsletter-form button {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
};

export default Newsletter;
