import { Link } from 'react-router-dom';
import ImageWithFallback from './ImageWithFallback';
import promoBanner from '../assets/images/promo-banner.jpg';

const PromoBanner = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="promo-banner">
          <ImageWithFallback src={promoBanner} alt="Special Promotion" className="promo-image" />
          <div className="promo-content">
            <h2 className="promo-title">SPECIAL OFFER</h2>
            <p className="promo-description">Get 20% off on all summer collection items</p>
            <Link to="/shop" className="btn-primary">
              Shop Now
            </Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .promo-banner {
          position: relative;
          border-radius: 8px;
          overflow: hidden;
        }

        .promo-image {
          width: 100%;
          height: 400px;
          object-fit: cover;
          display: block;
        }

        .promo-content {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          text-align: center;
          color: white;
          text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
        }

        .promo-title {
          font-size: 48px;
          font-weight: 600;
          margin: 0 0 16px;
          letter-spacing: 2px;
        }

        .promo-description {
          font-size: 18px;
          margin: 0 0 32px;
        }

        @media (max-width: 768px) {
          .promo-image {
            height: 300px;
          }

          .promo-title {
            font-size: 32px;
          }

          .promo-description {
            font-size: 16px;
          }
        }
      `}</style>
    </section>
  );
};

export default PromoBanner;
