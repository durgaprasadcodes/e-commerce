import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Heart } from 'lucide-react';
import './footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="main-footer">
      {/* Back to Top bar */}
      <button className="back-to-top-bar" onClick={scrollToTop}>
        <ArrowUp size={16} />
        <span>Back to top</span>
      </button>

      {/* Footer link columns */}
      <div className="footer-links-section">
        <div className="footer-links-container">
          <div className="footer-column">
            <h4 className="footer-col-title">Get to Know Us</h4>
            <ul>
              <li><Link to="/">About AuraCart</Link></li>
              <li><Link to="/products">Careers</Link></li>
              <li><Link to="/">Press Releases</Link></li>
              <li><Link to="/">Aura Science</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="footer-col-title">Connect with Us</h4>
            <ul>
              <li><a href="https://github.com" target="_blank" rel="noreferrer">Github</a></li>
              <li><a href="https://twitter.com" target="_blank" rel="noreferrer">Twitter</a></li>
              <li><a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a></li>
              <li><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="footer-col-title">Aura Payment Products</h4>
            <ul>
              <li><Link to="/">Aura Reward Cards</Link></li>
              <li><Link to="/">AuraCart.com Store Card</Link></li>
              <li><Link to="/">Aura Business Card</Link></li>
              <li><Link to="/">Shop with Points</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="footer-col-title">Let Us Help You</h4>
            <ul>
              <li><Link to="/profile">Your Account</Link></li>
              <li><Link to="/cart">Your Orders</Link></li>
              <li><Link to="/">Shipping Rates & Policies</Link></li>
              <li><Link to="/">Help Center</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom section */}
      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <div className="footer-logo">
            <span>Aura</span><span className="logo-accent">Cart</span>
          </div>
          
          <div className="footer-copyright">
            <span>&copy; {new Date().getFullYear()} AuraCart, Inc. or its affiliates.</span>
            <span className="crafted-with">
              Made with <Heart size={12} className="heart-icon" /> by Antigravity
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
