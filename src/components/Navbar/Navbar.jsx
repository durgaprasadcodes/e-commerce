import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, ShoppingCart, User, Sun, Moon, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import SearchBar from '../SearchBar/SearchBar';
import './navbar.css';

const Navbar = () => {
  const { user, logoutUser } = useAuth();
  const { cartCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const navigate = useNavigate();

  // Apply theme to document element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
    setMobileMenuOpen(false);
  };

  return (
    <header className="navbar-header">
      <div className="navbar-container">
        {/* Left Side: Brand Logo & Hamburger */}
        <div className="nav-left">
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
          
          <Link to="/" className="nav-logo">
            <span>Aura</span><span className="logo-accent">Cart</span>
          </Link>
        </div>

        {/* Center: Search Bar */}
        <div className="nav-center-desktop">
          <SearchBar />
        </div>

        {/* Right Side: Navigation Links & Controls */}
        <div className="nav-right">
          {/* Category Listing Shortcut */}
          <Link to="/products" className="nav-link desktop-only">Shop All</Link>

          {/* Theme Toggle */}
          <button className="theme-toggle-btn" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {/* Auth Link */}
          {user ? (
            <div className="nav-user-menu desktop-only">
              <Link to="/profile" className="nav-user-info">
                <span className="nav-user-hello">Hello, {user.name.split(' ')[0]}</span>
                <span className="nav-user-account">Profile & Account</span>
              </Link>
            </div>
          ) : (
            <Link to="/login" className="nav-link nav-auth-btn desktop-only">
              <User size={18} />
              <span>Sign In</span>
            </Link>
          )}

          {/* Cart Icon */}
          <Link to="/cart" className="nav-cart-btn" aria-label="View Cart">
            <div className="cart-icon-wrapper">
              <ShoppingCart size={22} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </div>
            <span className="cart-text desktop-only">Cart</span>
          </Link>
        </div>
      </div>

      {/* Subnav row for desktop categories link */}
      <div className="subnav-row desktop-only">
        <div className="subnav-container">
          <Link to="/products" className="subnav-link">All Products</Link>
          <Link to="/products?category=electronics" className="subnav-link">Electronics</Link>
          <Link to="/products?category=jewelery" className="subnav-link">Jewelry</Link>
          <Link to="/products?category=men's clothing" className="subnav-link">Men's Fashion</Link>
          <Link to="/products?category=women's clothing" className="subnav-link">Women's Fashion</Link>
        </div>
      </div>

      {/* Mobile Drawer Slide-Out Menu */}
      <div className={`mobile-sidebar-overlay ${mobileMenuOpen ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)} />
      <div className={`mobile-sidebar ${mobileMenuOpen ? 'active' : ''}`}>
        <div className="mobile-sidebar-header">
          <span className="mobile-sidebar-title">Menu</span>
          <button className="close-sidebar-btn" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
            <X size={24} />
          </button>
        </div>

        <div className="mobile-sidebar-search">
          <SearchBar />
        </div>

        <div className="mobile-sidebar-body">
          <div className="mobile-nav-group">
            <h4 className="mobile-nav-heading">Shop By Category</h4>
            <Link to="/products" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">All Categories</Link>
            <Link to="/products?category=electronics" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">Electronics</Link>
            <Link to="/products?category=jewelery" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">Jewelry</Link>
            <Link to="/products?category=men's clothing" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">Men's Clothing</Link>
            <Link to="/products?category=women's clothing" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">Women's Clothing</Link>
          </div>

          <div className="mobile-nav-group divider">
            <h4 className="mobile-nav-heading">Account & Settings</h4>
            {user ? (
              <>
                <Link to="/profile" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">My Profile</Link>
                <Link to="/cart" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">Shopping Cart ({cartCount})</Link>
                <button onClick={handleLogout} className="mobile-logout-btn">
                  <LogOut size={16} />
                  <span>Sign Out</span>
                </button>
              </>
            ) : (
              <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link mobile-login-link">
                <User size={16} />
                <span>Sign In / Register</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
