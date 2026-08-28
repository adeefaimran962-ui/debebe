import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Heart, Minus, Plus, Star, ChevronDown, Package, Shield, RotateCcw } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import ImageWithFallback from '../components/ImageWithFallback';
import { products } from '../data/products';
import { useShop } from '../context/ShopContext';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, addToWishlist, isInWishlist } = useShop();
  
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeAccordion, setActiveAccordion] = useState(null);

  useEffect(() => {
    const foundProduct = products.find(p => p.id === parseInt(id));
    setProduct(foundProduct);
    if (foundProduct && foundProduct.images) {
      setSelectedImage(0);
    }
  }, [id]);

  if (!product) {
    return (
      <>
        <Header />
        <main className="product-not-found">
          <div className="container">
            <h1>Product Not Found</h1>
            <p>The product you're looking for doesn't exist or has been removed.</p>
            <Link to="/shop" className="btn-primary">
              Back to Shop
            </Link>
          </div>
        </main>
        <Footer />
        <style jsx>{`
          .product-not-found {
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 60vh;
            text-align: center;
          }
          .product-not-found h1 {
            font-size: 36px;
            margin-bottom: 16px;
          }
          .product-not-found p {
            color: var(--text-secondary);
            margin-bottom: 24px;
          }
        `}</style>
      </>
    );
  }

  const handleAddToCart = () => {
    if (product.sizes && product.sizes.length > 0 && !selectedSize) {
      alert('Please select a size');
      return;
    }
    if (product.colors && product.colors.length > 0 && !selectedColor) {
      alert('Please select a color');
      return;
    }

    addToCart({
      ...product,
      selectedSize,
      selectedColor,
      quantity
    });
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/cart');
  };

  const handleWishlist = () => {
    addToWishlist(product);
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };

  const toggleAccordion = (section) => {
    setActiveAccordion(activeAccordion === section ? null : section);
  };

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const demoReviews = [
    { rating: 5, text: "Beautiful quality and very comfortable. My daughter loves it!", author: "Sarah M." },
    { rating: 4, text: "Great fit and soft material. Would recommend.", author: "Jennifer K." },
    { rating: 5, text: "Perfect for special occasions. The color is exactly as shown.", author: "Emily R." }
  ];

  return (
    <>
      <Header />
      <main className="product-details-page">
        <div className="container">
          {/* Breadcrumb */}
          <nav className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/shop">Shop</Link>
            <span>/</span>
            <Link to={`/shop?category=${product.category.toLowerCase()}`}>{product.category}</Link>
            <span>/</span>
            <span>{product.name}</span>
          </nav>

          <div className="product-content">
            {/* Image Gallery */}
            <div className="product-gallery">
              <div className="main-image">
                <ImageWithFallback src={product.images[selectedImage]} alt={product.name} />
              </div>
              {product.images.length > 1 && (
                <div className="thumbnail-grid">
                  {product.images.map((img, index) => (
                    <button
                      key={index}
                      className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                      onClick={() => setSelectedImage(index)}
                    >
                      <ImageWithFallback src={img} alt={`${product.name} view ${index + 1}`} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="product-info">
              <span className="product-category">{product.category}</span>
              <h1 className="product-title">{product.name}</h1>
              
              <div className="product-rating">
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'} />
                  ))}
                </div>
                <span className="review-count">({product.reviewCount} Reviews)</span>
              </div>

              <div className="product-price">
                <span className="current-price">${product.price.toFixed(2)}</span>
                {product.oldPrice && (
                  <>
                    <span className="old-price">${product.oldPrice.toFixed(2)}</span>
                    <span className="sale-badge">
                      {Math.round((1 - product.price / product.oldPrice) * 100)}% OFF
                    </span>
                  </>
                )}
              </div>

              {product.isNew && <span className="badge new">NEW</span>}
              {product.isSale && <span className="badge sale">SALE</span>}

              <p className="product-description">{product.description}</p>

              {/* Size Selector */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="product-option">
                  <div className="option-header">
                    <label>SELECT SIZE</label>
                    <button className="size-guide-link">Size Guide</button>
                  </div>
                  <div className="size-selector">
                    {product.sizes.map(size => (
                      <button
                        key={size}
                        className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                        onClick={() => setSelectedSize(size)}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                  {!selectedSize && <span className="error-message">Please select a size</span>}
                </div>
              )}

              {/* Color Selector */}
              {product.colors && product.colors.length > 0 && (
                <div className="product-option">
                  <label>COLOR</label>
                  <div className="color-selector">
                    {product.colors.map(color => (
                      <button
                        key={color}
                        className={`color-btn ${selectedColor === color ? 'active' : ''}`}
                        onClick={() => setSelectedColor(color)}
                        title={color}
                      >
                        <span className={`color-swatch color-${color.toLowerCase()}`} />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="product-option">
                <label>QUANTITY</label>
                <div className="quantity-selector">
                  <button onClick={() => handleQuantityChange(-1)} disabled={quantity <= 1}>
                    <Minus size={16} />
                  </button>
                  <span>{quantity}</span>
                  <button onClick={() => handleQuantityChange(1)} disabled={quantity >= product.stock}>
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="product-actions">
                <button
                  className="btn-primary add-to-cart-btn"
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                >
                  {product.stock === 0 ? 'OUT OF STOCK' : 'ADD TO CART'}
                </button>
                <button
                  className="btn-secondary buy-now-btn"
                  onClick={handleBuyNow}
                  disabled={product.stock === 0}
                >
                  BUY NOW
                </button>
                <button
                  className={`wishlist-btn ${isInWishlist(product.id) ? 'active' : ''}`}
                  onClick={handleWishlist}
                  aria-label="Add to wishlist"
                >
                  <Heart size={20} fill={isInWishlist(product.id) ? 'currentColor' : 'none'} />
                </button>
              </div>

              {/* Shipping Info */}
              <div className="shipping-info">
                <div className="shipping-item">
                  <Package size={20} />
                  <span>Fast Shipping</span>
                </div>
                <div className="shipping-item">
                  <Shield size={20} />
                  <span>Secure Payments</span>
                </div>
                <div className="shipping-item">
                  <RotateCcw size={20} />
                  <span>Easy Returns</span>
                </div>
              </div>
            </div>
          </div>

          {/* Accordions */}
          <div className="product-accordions">
            {[
              { id: 'description', title: 'DESCRIPTION', content: product.description },
              { id: 'details', title: 'PRODUCT DETAILS', content: product.details },
              { id: 'shipping', title: 'SHIPPING & RETURNS', content: 'Free shipping on orders over $50. Returns accepted within 30 days of purchase.' }
            ].map(accordion => (
              <div key={accordion.id} className="accordion-item">
                <button
                  className={`accordion-header ${activeAccordion === accordion.id ? 'active' : ''}`}
                  onClick={() => toggleAccordion(accordion.id)}
                >
                  {accordion.title}
                  <ChevronDown size={20} className={`chevron ${activeAccordion === accordion.id ? 'open' : ''}`} />
                </button>
                {activeAccordion === accordion.id && (
                  <div className="accordion-content">
                    <p>{accordion.content}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Reviews */}
          <div className="reviews-section">
            <h2 className="section-title">Reviews</h2>
            <div className="reviews-summary">
              <div className="overall-rating">
                <span className="rating-number">{product.rating}</span>
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'} />
                  ))}
                </div>
                <span className="review-count">{product.reviewCount} Reviews</span>
              </div>
              <button className="btn-secondary write-review-btn">Write a Review</button>
            </div>
            <div className="reviews-list">
              {demoReviews.map((review, index) => (
                <div key={index} className="review-item">
                  <div className="review-rating">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill={i < review.rating ? 'currentColor' : 'none'} />
                    ))}
                  </div>
                  <p className="review-text">{review.text}</p>
                  <span className="review-author">- {review.author}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="related-products-section">
              <h2 className="section-title">You May Also Like</h2>
              <div className="related-products-grid">
                {relatedProducts.map(relatedProduct => (
                  <ProductCard key={relatedProduct.id} product={relatedProduct} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />

      <style jsx>{`
        .product-details-page {
          flex: 1;
          padding: 48px 0;
        }

        .breadcrumb {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          color: var(--text-secondary);
          margin-bottom: 32px;
        }

        .breadcrumb a {
          color: var(--text-secondary);
        }

        .breadcrumb a:hover {
          color: var(--text-primary);
        }

        .product-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 64px;
          margin-bottom: 64px;
        }

        .product-gallery {
          position: sticky;
          top: 100px;
        }

        .main-image {
          aspect-ratio: 1;
          background: var(--bg-secondary);
          margin-bottom: 16px;
          overflow: hidden;
        }

        .main-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .thumbnail-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
        }

        .thumbnail {
          aspect-ratio: 1;
          border: 2px solid transparent;
          background: var(--bg-secondary);
          overflow: hidden;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .thumbnail img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .thumbnail.active {
          border-color: var(--text-primary);
        }

        .thumbnail:hover {
          opacity: 0.8;
        }

        .product-info {
          display: flex;
          flex-direction: column;
        }

        .product-category {
          font-size: 12px;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 8px;
        }

        .product-title {
          font-size: 36px;
          font-weight: 400;
          margin: 0 0 16px;
          line-height: 1.2;
        }

        .product-rating {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 16px;
        }

        .stars {
          display: flex;
          color: var(--accent-color);
        }

        .review-count {
          font-size: 14px;
          color: var(--text-secondary);
        }

        .product-price {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }

        .current-price {
          font-size: 28px;
          font-weight: 600;
        }

        .old-price {
          font-size: 20px;
          color: var(--text-light);
          text-decoration: line-through;
        }

        .sale-badge {
          font-size: 12px;
          font-weight: 600;
          color: var(--sale-color);
          background: rgba(255, 107, 107, 0.1);
          padding: 4px 8px;
          border-radius: 4px;
        }

        .badge {
          display: inline-block;
          padding: 6px 12px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          margin-bottom: 16px;
        }

        .badge.new {
          background: var(--text-primary);
          color: white;
        }

        .badge.sale {
          background: var(--sale-color);
          color: white;
        }

        .product-description {
          font-size: 16px;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 32px;
        }

        .product-option {
          margin-bottom: 24px;
        }

        .option-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }

        .option-header label {
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 1px;
        }

        .size-guide-link {
          font-size: 13px;
          color: var(--text-secondary);
          text-decoration: underline;
          background: none;
          border: none;
          cursor: pointer;
        }

        .size-selector {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .size-btn {
          padding: 10px 20px;
          border: 1px solid var(--border-color);
          background: white;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .size-btn:hover {
          border-color: var(--text-primary);
        }

        .size-btn.active {
          background: var(--text-primary);
          color: white;
          border-color: var(--text-primary);
        }

        .color-selector {
          display: flex;
          gap: 12px;
        }

        .color-btn {
          width: 36px;
          height: 36px;
          border: 2px solid transparent;
          border-radius: 50%;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .color-btn.active {
          border-color: var(--text-primary);
        }

        .color-swatch {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          border: 1px solid var(--border-color);
        }

        .color-white { background: #ffffff; }
        .color-black { background: #000000; }
        .color-pink { background: #ffc0cb; }
        .color-blue { background: #87ceeb; }
        .color-beige { background: #f5f5dc; }
        .color-green { background: #90ee90; }
        .color-purple { background: #dda0dd; }

        .quantity-selector {
          display: flex;
          align-items: center;
          border: 1px solid var(--border-color);
          width: fit-content;
        }

        .quantity-selector button {
          width: 44px;
          height: 44px;
          background: white;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.3s ease;
        }

        .quantity-selector button:hover:not(:disabled) {
          background: var(--bg-secondary);
        }

        .quantity-selector button:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        .quantity-selector span {
          width: 60px;
          text-align: center;
          font-size: 16px;
        }

        .product-actions {
          display: flex;
          gap: 12px;
          margin-bottom: 24px;
        }

        .add-to-cart-btn,
        .buy-now-btn {
          flex: 1;
          padding: 16px 32px;
          font-size: 14px;
          font-weight: 600;
        }

        .wishlist-btn {
          width: 52px;
          height: 52px;
          border: 1px solid var(--border-color);
          background: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .wishlist-btn:hover {
          border-color: var(--sale-color);
          color: var(--sale-color);
        }

        .wishlist-btn.active {
          color: var(--sale-color);
          border-color: var(--sale-color);
        }

        .shipping-info {
          display: flex;
          gap: 32px;
          padding-top: 24px;
          border-top: 1px solid var(--border-color);
        }

        .shipping-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          color: var(--text-secondary);
        }

        .product-accordions {
          border-top: 1px solid var(--border-color);
          margin-bottom: 64px;
        }

        .accordion-item {
          border-bottom: 1px solid var(--border-color);
        }

        .accordion-header {
          width: 100%;
          padding: 20px 0;
          background: none;
          border: none;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          cursor: pointer;
        }

        .accordion-header:hover {
          color: var(--accent-color);
        }

        .chevron {
          transition: transform 0.3s ease;
        }

        .chevron.open {
         	transform: rotate(180deg);
        }

        .accordion-content {
          padding-bottom: 20px;
        }

        .accordion-content p {
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .reviews-section {
          margin-bottom: 64px;
        }

        .section-title {
          font-size: 28px;
          font-weight: 400;
          margin-bottom: 32px;
        }

        .reviews-summary {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 32px;
          padding-bottom: 32px;
          border-bottom: 1px solid var(--border-color);
        }

        .overall-rating {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .rating-number {
          font-size: 48px;
          font-weight: 600;
        }

        .reviews-list {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .review-item {
          padding: 24px;
          background: var(--bg-secondary);
          border-radius: 8px;
        }

        .review-rating {
          display: flex;
          gap: 4px;
          color: var(--accent-color);
          margin-bottom: 12px;
        }

        .review-text {
          color: var(--text-primary);
          line-height: 1.6;
          margin-bottom: 8px;
        }

        .review-author {
          font-size: 14px;
          color: var(--text-secondary);
        }

        .related-products-section {
          margin-bottom: 64px;
        }

        .related-products-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        .error-message {
          color: var(--sale-color);
          font-size: 13px;
          margin-top: 8px;
        }

        @media (max-width: 1024px) {
          .product-content {
            grid-template-columns: 1fr;
            gap: 32px;
          }

          .product-gallery {
            position: static;
          }

          .related-products-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 768px) {
          .product-details-page {
            padding: 32px 0;
          }

          .product-title {
            font-size: 28px;
          }

          .product-actions {
            flex-direction: column;
          }

          .wishlist-btn {
            width: 100%;
          }

          .shipping-info {
            flex-direction: column;
            gap: 16px;
          }

          .related-products-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 425px) {
          .product-price {
            flex-direction: column;
            align-items: flex-start;
          }

          .reviews-summary {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
          }
        }
      `}</style>
    </>
  );
};

export default ProductDetails;
