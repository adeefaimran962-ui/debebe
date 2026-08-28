import { Truck, Shield, RotateCcw, HeadphonesIcon } from 'lucide-react';

const features = [
  {
    icon: Truck,
    title: 'Fast Shipping',
    description: 'Free delivery on orders over $50'
  },
  {
    icon: Shield,
    title: 'Secure Payments',
    description: '100% secure payment processing'
  },
  {
    icon: RotateCcw,
    title: 'Easy Returns',
    description: '30-day return policy'
  },
  {
    icon: HeadphonesIcon,
    title: 'Customer Support',
    description: '24/7 dedicated support'
  }
];

const Features = () => {
  return (
    <section className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                <feature.icon size={32} />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .features-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 32px;
        }

        .feature-card {
          text-align: center;
          padding: 24px;
        }

        .feature-icon {
          width: 64px;
          height: 64px;
          margin: 0 auto 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-primary);
        }

        .feature-card h3 {
          font-size: 16px;
          font-weight: 500;
          margin: 0 0 8px;
          color: var(--text-primary);
        }

        .feature-card p {
          font-size: 14px;
          color: var(--text-secondary);
          margin: 0;
        }

        @media (max-width: 1024px) {
          .features-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 24px;
          }
        }

        @media (max-width: 768px) {
          .features-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .feature-card {
            padding: 20px;
          }
        }
      `}</style>
    </section>
  );
};

export default Features;
