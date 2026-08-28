import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, User, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import CartDrawer from './CartDrawer';
import SearchOverlay from './SearchOverlay';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { cartItemCount, wishlistCount, openCart } = useShop();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="header-content">
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <Link to="/" className="logo">
            DeBebe
          </Link>

          <nav className="desktop-nav">
            <Link to="/">Home</Link>
            <Link to="/shop">Shop</Link>
            <Link to="/best-sellers">Best Sellers</Link>
            <Link to="/new-in">New In</Link>
            <Link to="/collections">Collections</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </nav>

          <div className="header-actions">
            <button className="icon-btn" aria-label="Search" onClick={() => setIsSearchOpen(true)}>
              <Search size={20} />
            </button>
            <button className="icon-btn" aria-label="Account">
              <User size={20} />
            </button>
            <Link to="/wishlist" className="icon-btn" aria-label="Wishlist">
              <Heart size={20} />
              {wishlistCount > 0 && (
                <span className="cart-badge">{wishlistCount}</span>
              )}
            </Link>
            <button onClick={openCart} className="icon-btn cart-btn" aria-label="Cart">
              <ShoppingBag size={20} />
              {cartItemCount > 0 && (
                <span className="cart-badge">{cartItemCount}</span>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <nav className="mobile-nav">
          <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <Link to="/shop" onClick={() => setIsMobileMenuOpen(false)}>Shop</Link>
          <Link to="/best-sellers" onClick={() => setIsMobileMenuOpen(false)}>Best Sellers</Link>
          <Link to="/new-in" onClick={() => setIsMobileMenuOpen(false)}>New In</Link>
          <Link to="/collections" onClick={() => setIsMobileMenuOpen(false)}>Collections</Link>
          <Link to="/about" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
          <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
        </nav>
      </div>

      <CartDrawer />
      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      <style jsx>{`
        .header {
          position: sticky;
          top: 0;
          z-index: 1000;
          background: var(--bg-primary);
          border-bottom: 1px solid var(--border-color);
          transition: box-shadow 0.3s ease;
        }

        .header.scrolled {
          box-shadow: var(--shadow-sm);
        }

        .header-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: var(--header-height);
          gap: 24px;
        }

        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 8px;
        }

        .logo {
          font-size: 28px;
          font-weight: 400;
          letter-spacing: 2px;
          color: var(--text-primary);
          text-transform: uppercase;
        }

        .desktop-nav {
          display: flex;
          gap: 32px;
          align-items: center;
        }

        .desktop-nav a {
          font-size: 14px;
          font-weight: 400;
          letter-spacing: 0.5px;
          color: var(--text-primary);
          position: relative;
        }

        .desktop-nav a::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 1px;
          background: var(--text-primary);
          transition: width 0.3s ease;
        }

        .desktop-nav a:hover::after {
          width: 100%;
        }

        .header-actions {
          display: flex;
          gap: 16px;
          align-items: center;
        }

        .icon-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 8px;
          color: var(--text-primary);
          position: relative;
          transition: color 0.3s ease;
        }

        .icon-btn:hover {
          color: var(--text-secondary);
        }

        .cart-badge {
          position: absolute;
          top: 4px;
          right: 4px;
          background: var(--text-primary);
          color: white;
          font-size: 10px;
          font-weight: 600;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .mobile-menu {
          display: none;
          position: fixed;
          top: var(--header-height);
          left: 0;
          right: 0;
          background: var(--bg-primary);
          border-bottom: 1px solid var(--border-color);
          padding: 24px;
          transform: translateY(-100%);
          opacity: 0;
          transition: all 0.3s ease;
        }

        .mobile-menu.open {
          transform: translateY(0);
          opacity: 1;
        }

        .mobile-nav {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .mobile-nav a {
          font-size: 16px;
          padding: 12px 0;
          border-bottom: 1px solid var(--border-color);
        }

        @media (max-width: 1024px) {
          .desktop-nav {
            gap: 24px;
          }

          .desktop-nav a {
            font-size: 13px;
          }
        }

        @media (max-width: 768px) {
          .mobile-menu-btn {
            display: block;
          }

          .desktop-nav {
            display: none;
          }

          .logo {
            font-size: 24px;
          }

          .mobile-menu {
            display: block;
          }

          .header-actions {
            gap: 8px;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
