import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import './product-card.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { id, title, price, image, rating, category } = product;

  // Function to render stars based on rating
  const renderStars = (rate) => {
    const stars = [];
    const fullStars = Math.floor(rate);
    const hasHalf = rate - fullStars >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} size={14} className="star-icon filled" />);
      } else if (i === fullStars + 1 && hasHalf) {
        stars.push(<Star key={i} size={14} className="star-icon half-filled" />);
      } else {
        stars.push(<Star key={i} size={14} className="star-icon" />);
      }
    }
    return stars;
  };

  return (
    <div className="product-card glass-panel glass-panel-hover">
      <Link to={`/product/${id}`} className="product-img-link">
        <div className="product-img-container">
          <img src={image} alt={title} className="product-img" loading="lazy" />
          <span className="product-category-tag">{category}</span>
        </div>
      </Link>

      <div className="product-info">
        <Link to={`/product/${id}`} className="product-title-link">
          <h3 className="product-card-title">{title}</h3>
        </Link>

        <div className="product-rating-row">
          <div className="product-stars">
            {renderStars(rating?.rate || 0)}
          </div>
          <span className="product-rating-count">({rating?.count || 0})</span>
        </div>

        <div className="product-price-row">
          <span className="product-card-price">${price.toFixed(2)}</span>
          <button
            className="product-add-cart-btn"
            onClick={(e) => {
              e.preventDefault();
              addToCart(product, 1);
            }}
            title="Add to Cart"
          >
            <ShoppingCart size={16} />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
