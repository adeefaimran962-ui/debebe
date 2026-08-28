import { Link } from 'react-router-dom';
import ImageWithFallback from './ImageWithFallback';
import heroImage from '../assets/images/hero.jpg';
import heroMobileImage from '../assets/images/hero-mobile.jpg';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-image">
        <picture>
          <source srcSet={heroMobileImage} media="(max-width: 768px)" />
          <ImageWithFallback 
            src={heroImage} 
            alt="Children's Fashion"
          />
        </picture>
        <div className="hero-overlay" />
      </div>
      <div className="hero-content">
        <div className="container">
          <span className="hero-badge">NEW COLLECTION</span>
          <h1 className="hero-title">
            Little Styles,<br />
            Big Adventures
          </h1>
          <p className="hero-description">
            Discover beautiful and comfortable styles for every little moment.
          </p>
          <div className="hero-buttons">
            <Link to="/shop" className="btn-primary">
              Shop Now
            </Link>
            <Link to="/collections" className="btn-secondary">
              Explore Collection
            </Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero {
          position: relative;
          height: 90vh;
          min-height: 600px;
          max-height: 900px;
          overflow: hidden;
        }

        .hero-image {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
        }

        .hero-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(to right, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.1) 100%);
        }

        .hero-content {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          display: flex;
          align-items: center;
          color: white;
        }

        .hero-content .container {
          max-width: 800px;
        }

        .hero-badge {
          display: inline-block;
          background: rgba(255, 255, 255, 0.9);
          color: var(--text-primary);
          padding: 8px 20px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 24px;
        }

        .hero-title {
          font-size: 72px;
          font-weight: 400;
          line-height: 1.1;
          letter-spacing: -2px;
          margin-bottom: 24px;
        }

        .hero-description {
          font-size: 20px;
          line-height: 1.6;
          margin-bottom: 40px;
          opacity: 0.95;
          max-width: 500px;
        }

        .hero-buttons {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }

        .hero-buttons .btn-primary,
        .hero-buttons .btn-secondary {
          background: white;
          color: var(--text-primary);
          border-color: white;
        }

        .hero-buttons .btn-primary:hover {
          background: transparent;
          color: white;
        }

        .hero-buttons .btn-secondary:hover {
          background: white;
          color: var(--text-primary);
        }

        @media (max-width: 1024px) {
          .hero-title {
            font-size: 56px;
          }

          .hero-description {
            font-size: 18px;
          }
        }

        @media (max-width: 768px) {
          .hero {
            height: 80vh;
            min-height: 500px;
          }

          .hero-title {
            font-size: 42px;
            letter-spacing: -1px;
          }

          .hero-description {
            font-size: 16px;
            margin-bottom: 32px;
          }

          .hero-buttons {
            flex-direction: column;
            width: 100%;
          }

          .hero-buttons button,
          .hero-buttons a {
            width: 100%;
            text-align: center;
          }
        }

        @media (max-width: 425px) {
          .hero-title {
            font-size: 32px;
          }

          .hero-description {
            font-size: 14px;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
