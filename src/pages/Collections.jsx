import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ImageWithFallback from '../components/ImageWithFallback';
import collectionEveryday from '../assets/images/collection-everyday.jpg';
import collectionAdventure from '../assets/images/collection-adventure.jpg';
import collectionSpecial from '../assets/images/collection-special.jpg';
import collectionComfy from '../assets/images/collection-comfy.jpg';

const Collections = () => {
  const collections = [
    {
      id: 'everyday-essentials',
      title: 'EVERYDAY ESSENTIALS',
      description: 'Comfortable and practical pieces for everyday wear',
      image: collectionEveryday
    },
    {
      id: 'little-adventures',
      title: 'LITTLE ADVENTURES',
      description: 'Durable and stylish for outdoor play and exploration',
      image: collectionAdventure
    },
    {
      id: 'special-moments',
      title: 'SPECIAL MOMENTS',
      description: 'Elegant outfits for birthdays, holidays, and celebrations',
      image: collectionSpecial
    },
    {
      id: 'comfy-cute',
      title: 'COMFY & CUTE',
      description: 'Soft, cozy, and adorable pieces your little ones will love',
      image: collectionComfy
    }
  ];

  return (
    <>
      <Header />
      <main className="collections-page">
        <div className="container">
          <h1 className="page-title">COLLECTIONS</h1>
          <p className="page-subtitle">Explore our carefully curated collections.</p>

          <div className="collections-grid">
            {collections.map(collection => (
              <div key={collection.id} className="collection-card">
                <div className="collection-image">
                  <ImageWithFallback src={collection.image} alt={collection.title} />
                </div>
                <div className="collection-content">
                  <h2>{collection.title}</h2>
                  <p>{collection.description}</p>
                  <Link 
                    to={`/shop?collection=${collection.id}`} 
                    className="shop-collection-btn"
                  >
                    SHOP COLLECTION
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />

      <style jsx>{`
        .collections-page {
          flex: 1;
          padding: 48px 0;
        }

        .page-title {
          font-size: 36px;
          font-weight: 400;
          margin: 0 0 8px;
          text-align: center;
        }

        .page-subtitle {
          color: var(--text-secondary);
          font-size: 16px;
          margin: 0 0 48px;
          text-align: center;
        }

        .collections-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 32px;
        }

        .collection-card {
          background: white;
          border: 1px solid var(--border-color);
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .collection-card:hover {
          box-shadow: var(--shadow-md);
          transform: translateY(-4px);
        }

        .collection-image {
          aspect-ratio: 4/3;
          overflow: hidden;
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

        .collection-content {
          padding: 32px;
          text-align: center;
        }

        .collection-content h2 {
          font-size: 24px;
          font-weight: 500;
          margin: 0 0 12px;
        }

        .collection-content p {
          color: var(--text-secondary);
          margin: 0 0 24px;
          line-height: 1.6;
        }

        .shop-collection-btn {
          display: inline-block;
          padding: 14px 32px;
          background: var(--text-primary);
          color: white;
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
          transition: background 0.3s ease;
        }

        .shop-collection-btn:hover {
          background: var(--accent-color);
        }

        @media (max-width: 768px) {
          .collections-page {
            padding: 32px 0;
          }

          .page-title {
            font-size: 28px;
          }

          .collections-grid {
            grid-template-columns: 1fr;
          }

          .collection-content {
            padding: 24px;
          }
        }
      `}</style>
    </>
  );
};

export default Collections;
