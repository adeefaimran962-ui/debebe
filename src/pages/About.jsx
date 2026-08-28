import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ImageWithFallback from '../components/ImageWithFallback';
import aboutImage from '../assets/images/about.jpg';
import { Heart, Star, Sparkles } from 'lucide-react';

const About = () => {
  return (
    <>
      <Header />
      <main className="about-page">
        <div className="hero-section">
          <div className="container">
            <div className="hero-content">
              <h1>ABOUT DEBEBE</h1>
              <p>Thoughtfully designed styles for little ones, made for every adventure.</p>
            </div>
          </div>
          <div className="hero-image">
            <ImageWithFallback src={aboutImage} alt="Children playing" />
          </div>
        </div>

        <div className="container">
          <section className="story-section">
            <h2>OUR STORY</h2>
            <p className="story-text">
              DeBebe was born from a simple belief: children deserve clothing that's as comfortable as it is beautiful. 
              Founded with a passion for quality and an eye for design, we create pieces that let kids be kids while 
              looking absolutely adorable. Every stitch, every fabric choice, every detail is made with love and care.
            </p>
          </section>

          <section className="philosophy-section">
            <h2>OUR PHILOSOPHY</h2>
            <div className="values-grid">
              <div className="value-card">
                <Heart size={40} className="value-icon" />
                <h3>Comfort</h3>
                <p>Soft fabrics that feel gentle against delicate skin, designed for all-day play and comfort.</p>
              </div>
              <div className="value-card">
                <Star size={40} className="value-icon" />
                <h3>Quality</h3>
                <p>Crafted with premium materials and attention to detail, pieces that last through countless adventures.</p>
              </div>
              <div className="value-card">
                <Sparkles size={40} className="value-icon" />
                <h3>Little Moments</h3>
                <p>Celebrating the magic of childhood with styles that make every moment special and memorable.</p>
              </div>
            </div>
          </section>

          <section className="adventure-section">
            <div className="adventure-content">
              <h2>DESIGNED FOR LITTLE ADVENTURES</h2>
              <p>
                From first steps to playground adventures, from birthday parties to cozy days at home, 
                our collection is designed to accompany your little ones through every precious moment. 
                We believe in clothing that moves with them, inspires confidence, and creates memories 
                that last a lifetime.
              </p>
              <Link to="/shop" className="btn-primary">
                SHOP NOW
              </Link>
            </div>
            <div className="adventure-image">
              <ImageWithFallback src="https://images.unsplash.com/photo-1503944168839-5d5b5f7e8f5e?w=800&h=600&fit=crop" alt="Children adventure" />
            </div>
          </section>

          <section className="cta-section">
            <h2>DISCOVER THE COLLECTION</h2>
            <p>Explore our thoughtfully designed pieces for your little ones.</p>
            <Link to="/shop" className="btn-primary">
              SHOP COLLECTION
            </Link>
          </section>
        </div>
      </main>
      <Footer />

      <style jsx>{`
        .about-page {
          flex: 1;
        }

        .hero-section {
          position: relative;
          height: 500px;
          display: flex;
          align-items: center;
          background: var(--bg-secondary);
        }

        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 600px;
        }

        .hero-content h1 {
          font-size: 48px;
          font-weight: 400;
          margin: 0 0 16px;
        }

        .hero-content p {
          font-size: 18px;
          color: var(--text-secondary);
          margin: 0;
        }

        .hero-image {
          position: absolute;
          top: 0;
          right: 0;
          width: 50%;
          height: 100%;
        }

        .hero-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .story-section {
          padding: 80px 0;
          text-align: center;
          max-width: 800px;
          margin: 0 auto;
        }

        .story-section h2 {
          font-size: 32px;
          font-weight: 400;
          margin: 0 0 24px;
        }

        .story-text {
          font-size: 16px;
          line-height: 1.8;
          color: var(--text-secondary);
        }

        .philosophy-section {
          padding: 80px 0;
          background: var(--bg-secondary);
        }

        .philosophy-section h2 {
          font-size: 32px;
          font-weight: 400;
          margin: 0 0 48px;
          text-align: center;
        }

        .values-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
        }

        .value-card {
          text-align: center;
          padding: 32px;
          background: white;
          border: 1px solid var(--border-color);
        }

        .value-icon {
          color: var(--accent-color);
          margin-bottom: 16px;
        }

        .value-card h3 {
          font-size: 20px;
          font-weight: 500;
          margin: 0 0 12px;
        }

        .value-card p {
          color: var(--text-secondary);
          line-height: 1.6;
          margin: 0;
        }

        .adventure-section {
          padding: 80px 0;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 64px;
          align-items: center;
        }

        .adventure-content h2 {
          font-size: 32px;
          font-weight: 400;
          margin: 0 0 24px;
        }

        .adventure-content p {
          color: var(--text-secondary);
          line-height: 1.8;
          margin: 0 0 32px;
        }

        .adventure-image img {
          width: 100%;
          height: auto;
          border-radius: 4px;
        }

        .cta-section {
          padding: 80px 0;
          text-align: center;
          background: var(--bg-secondary);
        }

        .cta-section h2 {
          font-size: 32px;
          font-weight: 400;
          margin: 0 0 16px;
        }

        .cta-section p {
          color: var(--text-secondary);
          margin: 0 0 32px;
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

        @media (max-width: 1024px) {
          .hero-section {
            height: 400px;
          }

          .hero-content h1 {
            font-size: 36px;
          }

          .values-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .hero-section {
            height: auto;
            padding: 48px 0;
          }

          .hero-image {
            position: relative;
            width: 100%;
            height: 300px;
          }

          .hero-content {
            margin-bottom: 24px;
          }

          .story-section,
          .philosophy-section,
          .adventure-section,
          .cta-section {
            padding: 48px 0;
          }

          .adventure-section {
            grid-template-columns: 1fr;
            gap: 32px;
          }

          .adventure-image {
            order: -1;
          }
        }
      `}</style>
    </>
  );
};

export default About;
