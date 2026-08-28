import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { Filter, X, ChevronDown, SlidersHorizontal } from 'lucide-react';

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(12);
  
  // Filter states
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 200 });
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [availability, setAvailability] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  // Initialize from URL
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    const collectionParam = searchParams.get('collection');
    
    if (categoryParam) {
      // Capitalize first letter to match category names
      const capitalized = categoryParam.charAt(0).toUpperCase() + categoryParam.slice(1).toLowerCase();
      setSelectedCategory(capitalized);
    }
    
    if (collectionParam) {
      // Map collection IDs to categories
      const collectionCategories = {
        'everyday-essentials': 'Baby',
        'little-adventures': 'Boys',
        'special-moments': 'Girls',
        'comfy-cute': 'Baby'
      };
      setSelectedCategory(collectionCategories[collectionParam] || 'All');
    }
  }, [searchParams]);

  const categories = ['All', 'Baby', 'Boys', 'Girls', 'Shoes', 'Accessories', 'Toys'];
  const sizes = ['Newborn', '0-3M', '3-6M', '6-12M', '1-2Y', '2-4Y', '4-6Y', '6-8Y', '8-12Y'];
  const colors = ['White', 'Black', 'Pink', 'Blue', 'Beige', 'Green'];
  const sortOptions = [
    { value: 'featured', label: 'Featured' },
    { value: 'newest', label: 'Newest' },
    { value: 'bestSelling', label: 'Best Selling' },
    { value: 'priceLow', label: 'Price: Low to High' },
    { value: 'priceHigh', label: 'Price: High to Low' },
    { value: 'nameAZ', label: 'Name: A-Z' }
  ];

  // Filter products
  const filteredProducts = products.filter(product => {
    if (selectedCategory !== 'All' && product.category !== selectedCategory) return false;
    if (product.price < priceRange.min || product.price > priceRange.max) return false;
    if (availability === 'inStock' && !product.inStock) return false;
    if (availability === 'outOfStock' && product.inStock) return false;
    return true;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      case 'priceLow':
        return a.price - b.price;
      case 'priceHigh':
        return b.price - a.price;
      case 'nameAZ':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  const displayedProducts = sortedProducts.slice(0, visibleCount);
  const hasMore = sortedProducts.length > visibleCount;

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', category);
    }
    setSearchParams(searchParams);
    setVisibleCount(12);
  };

  const handleSizeToggle = (size) => {
    setSelectedSizes(prev => 
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const handleColorToggle = (color) => {
    setSelectedColors(prev => 
      prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
    );
  };

  const clearAllFilters = () => {
    setSelectedCategory('All');
    setPriceRange({ min: 0, max: 200 });
    setSelectedSizes([]);
    setSelectedColors([]);
    setAvailability('all');
    setSortBy('featured');
    setSearchParams({});
    setVisibleCount(12);
  };

  const removeFilter = (filterType, value) => {
    switch (filterType) {
      case 'category':
        handleCategoryChange('All');
        break;
      case 'size':
        setSelectedSizes(prev => prev.filter(s => s !== value));
        break;
      case 'color':
        setSelectedColors(prev => prev.filter(c => c !== value));
        break;
    }
  };

  const activeFilters = [];
  if (selectedCategory !== 'All') activeFilters.push({ type: 'category', value: selectedCategory });
  selectedSizes.forEach(size => activeFilters.push({ type: 'size', value: size }));
  selectedColors.forEach(color => activeFilters.push({ type: 'color', value: color }));

  return (
    <>
      <Header />
      <main className="shop-page">
        <div className="container">
          {/* Page Header */}
          <div className="shop-header">
            <nav className="breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Shop</span>
            </nav>
            <h1 className="page-title">Shop</h1>
            <p className="page-description">
              Discover our collection of carefully selected styles for little ones.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="filter-bar">
            <button 
              className="filter-toggle mobile-only"
              onClick={() => setIsFilterOpen(true)}
            >
              <SlidersHorizontal size={18} />
              Filter
              {activeFilters.length > 0 && <span className="filter-count">{activeFilters.length}</span>}
            </button>

            <div className="sort-wrapper">
              <label htmlFor="sort-select">Sort by:</label>
              <select 
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                {sortOptions.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>

            <div className="product-count">
              {sortedProducts.length} Products
            </div>
          </div>

          {/* Active Filters */}
          {activeFilters.length > 0 && (
            <div className="active-filters">
              {activeFilters.map((filter, index) => (
                <button 
                  key={index}
                  className="active-filter-tag"
                  onClick={() => removeFilter(filter.type, filter.value)}
                >
                  {filter.value}
                  <X size={14} />
                </button>
              ))}
              <button className="clear-all-btn" onClick={clearAllFilters}>
                Clear All
              </button>
            </div>
          )}

          <div className="shop-content">
            {/* Desktop Sidebar */}
            <aside className="filter-sidebar desktop-only">
              <div className="filter-section">
                <h3>Category</h3>
                <ul className="filter-list">
                  {categories.map(category => (
                    <li key={category}>
                      <button
                        className={`filter-option ${selectedCategory === category ? 'active' : ''}`}
                        onClick={() => handleCategoryChange(category)}
                      >
                        {category}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="filter-section">
                <h3>Price</h3>
                <div className="price-range">
                  <input
                    type="range"
                    min="0"
                    max="200"
                    value={priceRange.max}
                    onChange={(e) => setPriceRange({ ...priceRange, max: parseInt(e.target.value) })}
                  />
                  <div className="price-values">
                    <span>${priceRange.min}</span>
                    <span>${priceRange.max}</span>
                  </div>
                </div>
              </div>

              <div className="filter-section">
                <h3>Size</h3>
                <ul className="filter-list">
                  {sizes.map(size => (
                    <li key={size}>
                      <button
                        className={`filter-option ${selectedSizes.includes(size) ? 'active' : ''}`}
                        onClick={() => handleSizeToggle(size)}
                      >
                        {size}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="filter-section">
                <h3>Color</h3>
                <ul className="filter-list">
                  {colors.map(color => (
                    <li key={color}>
                      <button
                        className={`filter-option ${selectedColors.includes(color) ? 'active' : ''}`}
                        onClick={() => handleColorToggle(color)}
                      >
                        <span className={`color-swatch color-${color.toLowerCase()}`} />
                        {color}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="filter-section">
                <h3>Availability</h3>
                <ul className="filter-list">
                  <li>
                    <button
                      className={`filter-option ${availability === 'all' ? 'active' : ''}`}
                      onClick={() => setAvailability('all')}
                    >
                      All
                    </button>
                  </li>
                  <li>
                    <button
                      className={`filter-option ${availability === 'inStock' ? 'active' : ''}`}
                      onClick={() => setAvailability('inStock')}
                    >
                      In Stock
                    </button>
                  </li>
                  <li>
                    <button
                      className={`filter-option ${availability === 'outOfStock' ? 'active' : ''}`}
                      onClick={() => setAvailability('outOfStock')}
                    >
                      Out of Stock
                    </button>
                  </li>
                </ul>
              </div>
            </aside>

            {/* Product Grid */}
            <div className="shop-main">
              {displayedProducts.length > 0 ? (
                <>
                  <div className="products-grid">
                    {displayedProducts.map(product => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>

                  {hasMore && (
                    <div className="load-more-container">
                      <button 
                        className="btn-secondary"
                        onClick={() => setVisibleCount(prev => prev + 12)}
                      >
                        Load More
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="empty-state">
                  <Filter size={48} />
                  <h2>No products found</h2>
                  <p>Try changing your filters or explore another category.</p>
                  <button className="btn-primary" onClick={clearAllFilters}>
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Filter Drawer */}
      <div className={`filter-drawer-overlay ${isFilterOpen ? 'open' : ''}`} onClick={() => setIsFilterOpen(false)} />
      <div className={`filter-drawer ${isFilterOpen ? 'open' : ''}`}>
        <div className="filter-drawer-header">
          <h2>Filters</h2>
          <button onClick={() => setIsFilterOpen(false)} className="close-btn">
            <X size={24} />
          </button>
        </div>

        <div className="filter-drawer-content">
          <div className="filter-section">
            <h3>Category</h3>
            <ul className="filter-list">
              {categories.map(category => (
                <li key={category}>
                  <button
                    className={`filter-option ${selectedCategory === category ? 'active' : ''}`}
                    onClick={() => handleCategoryChange(category)}
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="filter-section">
            <h3>Price</h3>
            <div className="price-range">
              <input
                type="range"
                min="0"
                max="200"
                value={priceRange.max}
                onChange={(e) => setPriceRange({ ...priceRange, max: parseInt(e.target.value) })}
              />
              <div className="price-values">
                <span>${priceRange.min}</span>
                <span>${priceRange.max}</span>
              </div>
            </div>
          </div>

          <div className="filter-section">
            <h3>Size</h3>
            <ul className="filter-list">
              {sizes.map(size => (
                <li key={size}>
                  <button
                    className={`filter-option ${selectedSizes.includes(size) ? 'active' : ''}`}
                    onClick={() => handleSizeToggle(size)}
                  >
                    {size}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="filter-section">
            <h3>Color</h3>
            <ul className="filter-list">
              {colors.map(color => (
                <li key={color}>
                  <button
                    className={`filter-option ${selectedColors.includes(color) ? 'active' : ''}`}
                    onClick={() => handleColorToggle(color)}
                  >
                    <span className={`color-swatch color-${color.toLowerCase()}`} />
                    {color}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="filter-section">
            <h3>Availability</h3>
            <ul className="filter-list">
              <li>
                <button
                  className={`filter-option ${availability === 'all' ? 'active' : ''}`}
                  onClick={() => setAvailability('all')}
                >
                  All
                </button>
              </li>
              <li>
                <button
                  className={`filter-option ${availability === 'inStock' ? 'active' : ''}`}
                  onClick={() => setAvailability('inStock')}
                >
                  In Stock
                </button>
              </li>
              <li>
                <button
                  className={`filter-option ${availability === 'outOfStock' ? 'active' : ''}`}
                  onClick={() => setAvailability('outOfStock')}
                >
                  Out of Stock
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="filter-drawer-footer">
          <button className="btn-secondary" onClick={clearAllFilters}>
            Clear All
          </button>
          <button className="btn-primary" onClick={() => setIsFilterOpen(false)}>
            Apply Filters
          </button>
        </div>
      </div>

      <Footer />

      <style jsx>{`
        .shop-page {
          flex: 1;
          padding: 48px 0;
        }

        .shop-header {
          text-align: center;
          margin-bottom: 48px;
        }

        .breadcrumb {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 14px;
          color: var(--text-secondary);
          margin-bottom: 16px;
        }

        .breadcrumb a {
          color: var(--text-secondary);
        }

        .breadcrumb a:hover {
          color: var(--text-primary);
        }

        .page-title {
          font-size: 48px;
          font-weight: 400;
          letter-spacing: -1px;
          margin: 0 0 16px;
        }

        .page-description {
          font-size: 16px;
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto;
        }

        .filter-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 0;
          border-bottom: 1px solid var(--border-color);
          margin-bottom: 24px;
          flex-wrap: wrap;
          gap: 16px;
        }

        .filter-toggle {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          border: 1px solid var(--border-color);
          background: white;
          font-size: 14px;
          font-weight: 500;
          position: relative;
        }

        .filter-count {
          position: absolute;
          top: -8px;
          right: -8px;
          background: var(--text-primary);
          color: white;
          font-size: 10px;
          font-weight: 600;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .sort-wrapper {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .sort-wrapper label {
          font-size: 14px;
          color: var(--text-secondary);
        }

        .sort-wrapper select {
          padding: 10px 36px 10px 16px;
          border: 1px solid var(--border-color);
          background: white;
          font-size: 14px;
          font-family: inherit;
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 12px center;
        }

        .product-count {
          font-size: 14px;
          color: var(--text-secondary);
        }

        .active-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 24px;
        }

        .active-filter-tag {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          font-size: 13px;
          font-weight: 500;
        }

        .active-filter-tag:hover {
          border-color: var(--text-primary);
        }

        .clear-all-btn {
          padding: 8px 16px;
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          text-decoration: underline;
        }

        .clear-all-btn:hover {
          color: var(--text-primary);
        }

        .shop-content {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 48px;
        }

        .filter-sidebar {
          position: sticky;
          top: 100px;
          height: fit-content;
        }

        .filter-section {
          margin-bottom: 32px;
          padding-bottom: 32px;
          border-bottom: 1px solid var(--border-color);
        }

        .filter-section:last-child {
          border-bottom: none;
        }

        .filter-section h3 {
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          margin: 0 0 16px;
        }

        .filter-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .filter-list li {
          margin-bottom: 8px;
        }

        .filter-option {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 0;
          font-size: 14px;
          color: var(--text-secondary);
          text-align: left;
          width: 100%;
          background: none;
          border: none;
          cursor: pointer;
          transition: color 0.3s ease;
        }

        .filter-option:hover {
          color: var(--text-primary);
        }

        .filter-option.active {
          color: var(--text-primary);
          font-weight: 500;
        }

        .price-range {
          padding: 16px 0;
        }

        .price-range input[type="range"] {
          width: 100%;
          margin-bottom: 12px;
        }

        .price-values {
          display: flex;
          justify-content: space-between;
          font-size: 14px;
          color: var(--text-secondary);
        }

        .color-swatch {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          border: 1px solid var(--border-color);
        }

        .color-white { background: #ffffff; }
        .color-black { background: #000000; }
        .color-pink { background: #ffc0cb; }
        .color-blue { background: #87ceeb; }
        .color-beige { background: #f5f5dc; }
        .color-green { background: #90ee90; }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          margin-bottom: 48px;
        }

        .load-more-container {
          text-align: center;
          padding: 32px 0;
        }

        .empty-state {
          text-align: center;
          padding: 64px 24px;
        }

        .empty-state svg {
          color: var(--text-light);
          margin-bottom: 24px;
        }

        .empty-state h2 {
          font-size: 24px;
          font-weight: 400;
          margin: 0 0 8px;
        }

        .empty-state p {
          font-size: 16px;
          color: var(--text-secondary);
          margin-bottom: 24px;
        }

        /* Mobile Filter Drawer */
        .filter-drawer-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 1001;
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
        }

        .filter-drawer-overlay.open {
          opacity: 1;
          visibility: visible;
        }

        .filter-drawer {
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          width: 100%;
          max-width: 400px;
          background: white;
          z-index: 1002;
          transform: translateX(-100%);
          transition: transform 0.3s ease;
          display: flex;
          flex-direction: column;
        }

        .filter-drawer.open {
          transform: translateX(0);
        }

        .filter-drawer-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px 24px;
          border-bottom: 1px solid var(--border-color);
        }

        .filter-drawer-header h2 {
          font-size: 20px;
          font-weight: 500;
          margin: 0;
        }

        .close-btn {
          padding: 8px;
          background: none;
          border: none;
          cursor: pointer;
        }

        .filter-drawer-content {
          flex: 1;
          overflow-y: auto;
          padding: 24px;
        }

        .filter-drawer-footer {
          display: flex;
          gap: 12px;
          padding: 20px 24px;
          border-top: 1px solid var(--border-color);
        }

        .filter-drawer-footer button {
          flex: 1;
        }

        @media (max-width: 1280px) {
          .products-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
          }
        }

        @media (max-width: 1024px) {
          .shop-content {
            grid-template-columns: 1fr;
          }

          .filter-sidebar {
            display: none;
          }

          .mobile-only {
            display: flex;
          }

          .desktop-only {
            display: none;
          }
        }

        @media (max-width: 768px) {
          .shop-page {
            padding: 32px 0;
          }

          .page-title {
            font-size: 36px;
          }

          .products-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
          }

          .filter-bar {
            flex-direction: column;
            align-items: stretch;
          }

          .sort-wrapper {
            justify-content: space-between;
          }

          .sort-wrapper select {
            flex: 1;
          }

          .filter-drawer {
            max-width: 100%;
          }
        }

        @media (max-width: 425px) {
          .products-grid {
            gap: 12px;
          }

          .page-title {
            font-size: 28px;
          }
        }

        .mobile-only {
          display: none;
        }

        .desktop-only {
          display: block;
      `}</style>
    </>
  );
};

export default Shop;
