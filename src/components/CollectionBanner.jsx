import { Link } from 'react-router-dom';
import ImageWithFallback from './ImageWithFallback';
import collectionEveryday from '../assets/images/collection-everyday.jpg';
import collectionAdventure from '../assets/images/collection-adventure.jpg';
import collectionSpecial from '../assets/images/collection-special.jpg';

const collections = [
  {
    title: 'Everyday Essentials',
    description: 'Comfortable basics for daily wear',
    image: collectionEveryday,
    link: '/collections/everyday'
  },
  {
    title: 'Little Adventures',
    description: 'Ready for exploration and play',
    image: collectionAdventure,
    link: '/collections/adventures'
  },
  {
    title: 'Special Moments',
    description: 'Elegant styles for occasions',
    image: collectionSpecial,
    link: '/collections/special'
  }
];

const CollectionBanner = () => {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">Collections</h2>
        <p className="section-subtitle">Curated for every moment</p>

        <div className="collections-grid">
          {collections.map((collection, index) => (
            <Link key={index} to={collection.link} className="collection-card">
              <div className="collection-image">
                <ImageWithFallback src={collection.image} alt={collection.title} />
                <div className="collection-overlay" />
              </div>
              <div className="collection-content">
                <h3>{collection.title}</h3>
                <p>{collection.description}</p>
                <span className="shop-link">Shop Collection</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style jsx>{`
        .collections-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .collection-card {
          position: relative;
          aspect-ratio: 4/3;
          overflow: hidden;
          display: block;
        }

        .collection-image {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
        }

        .collection-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .collection-card:hover .collection-image img {
          transform: scale(1.05);
        }

        .collection-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%);
        }

        .collection-content {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 32px 24px;
          color: white;
          z-index: 2;
        }

        .collection-content h3 {
          font-size: 24px;
          font-weight: 500;
          margin: 0 0 8px;
        }

        .collection-content p {
          font-size: 14px;
          opacity: 0.9;
          margin: 0 0 16px;
        }

        .shop-link {
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 1px;
          text-transform: uppercase;
          display: inline-block;
          border-bottom: 1px solid white;
          padding-bottom: 4px;
        }

        @media (max-width: 1024px) {
          .collections-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .collection-content h3 {
            font-size: 20px;
          }
        }

        @media (max-width: 768px) {
          .collection-content {
            padding: 24px 16px;
          }

          .collection-content h3 {
            font-size: 18px;
          }
        }
      `}</style>
    </section>
  );
};

export default CollectionBanner;
