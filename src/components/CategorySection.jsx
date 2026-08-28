import { Link } from 'react-router-dom';
import ImageWithFallback from './ImageWithFallback';
import categoryBaby from '../assets/images/category-baby.jpg';
import categoryBoys from '../assets/images/category-boys.jpg';
import categoryGirls from '../assets/images/category-girls.jpg';
import categoryShoes from '../assets/images/category-shoes.jpg';
import categoryAccessories from '../assets/images/category-accessories.jpg';
import categoryToys from '../assets/images/category-toys.jpg';

const categories = [
  {
    name: 'Baby',
    image: categoryBaby,
    link: '/shop?category=baby'
  },
  {
    name: 'Boys',
    image: categoryBoys,
    link: '/shop?category=boys'
  },
  {
    name: 'Girls',
    image: categoryGirls,
    link: '/shop?category=girls'
  },
  {
    name: 'Shoes',
    image: categoryShoes,
    link: '/shop?category=shoes'
  },
  {
    name: 'Accessories',
    image: categoryAccessories,
    link: '/shop?category=accessories'
  },
  {
    name: 'Toys',
    image: categoryToys,
    link: '/shop?category=toys'
  }
];

const CategorySection = () => {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">Shop By Category</h2>
        <p className="section-subtitle">Find the perfect style</p>
        
        <div className="categories-grid">
          {categories.map((category, index) => (
            <Link key={index} to={category.link} className="category-card">
              <div className="category-image">
                <ImageWithFallback src={category.image} alt={category.name} />
                <div className="category-overlay" />
              </div>
              <div className="category-content">
                <h3>{category.name}</h3>
 <span className="category-link">Explore</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style jsx>{`
        .categories-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 16px;
        }

        .category-card {
          position: relative;
          aspect-ratio: 3/4;
          overflow: hidden;
          display: block;
        }

        .category-image {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
        }

        .category-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .category-card:hover .category-image img {
          transform: scale(1.1);
        }

        .category-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%);
        }

        .category-content {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 24px 16px;
          color: white;
          z-index: 2;
        }

        .category-content h3 {
          font-size: 18px;
          font-weight: 500;
          margin: 0 0 8px;
        }

        .category-link {
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 1px;
          text-transform: uppercase;
          opacity: 0;
          transform: translateY(10px);
          transition: all 0.3s ease;
          display: inline-block;
        }

        .category-card:hover .category-link {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 1280px) {
          .categories-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
          }
        }

        @media (max-width: 768px) {
          .categories-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
          }

          .category-content {
            padding: 16px 12px;
          }

          .category-content h3 {
            font-size: 16px;
          }

          .category-link {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 425px) {
          .categories-grid {
            gap: 8px;
          }

          .category-content h3 {
            font-size: 14px;
          }
        }
      `}</style>
    </section>
  );
};

export default CategorySection;
