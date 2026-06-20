import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, CreditCard, ChevronLeft, Plus, Minus } from 'lucide-react';
import { fetchProductById, fetchProductsByCategory } from '../../services/api';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import ProductCard from '../../components/ProductCard/ProductCard';
import { SkeletonDetail, Spinner } from '../../components/Loader/Loader';
import './product-details.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingRelated, setLoadingRelated] = useState(true);
  const [error, setError] = useState(null);

  // Fetch product data when ID changes
  useEffect(() => {
    const loadProductData = async () => {
      try {
        setLoading(true);
        setError(null);
        setQuantity(1); // Reset quantity on page load
        
        const data = await fetchProductById(id);
        if (!data || Object.keys(data).length === 0) {
          throw new Error('Product not found');
        }
        setProduct(data);
        
        // Fetch related products of same category
        loadRelatedProducts(data.category, data.id);
      } catch (err) {
        console.error('Error loading product detail:', err);
        setError('Could not retrieve product information.');
      } finally {
        setLoading(false);
      }
    };

    loadProductData();
  }, [id]);

  const loadRelatedProducts = async (category, currentId) => {
    try {
      setLoadingRelated(true);
      const data = await fetchProductsByCategory(category);
      // Filter out the current product
      const filtered = data.filter((item) => item.id !== currentId).slice(0, 4);
      setRelatedProducts(filtered);
    } catch (err) {
      console.error('Failed to load related products:', err);
    } finally {
      setLoadingRelated(false);
    }
  };

  const handleIncrement = () => setQuantity((prev) => prev + 1);
  const handleDecrement = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
    }
  };

  const handleBuyNow = () => {
    if (product) {
      addToCart(product, quantity);
      navigate('/checkout');
    }
  };

  // Star calculation
  const renderStars = (rate) => {
    const stars = [];
    const fullStars = Math.floor(rate);
    const hasHalf = rate - fullStars >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} size={16} className="star-icon filled" />);
      } else if (i === fullStars + 1 && hasHalf) {
        stars.push(<Star key={i} size={16} className="star-icon half-filled" />);
      } else {
        stars.push(<Star key={i} size={16} className="star-icon" />);
      }
    }
    return stars;
  };

  if (loading) {
    return <SkeletonDetail />;
  }

  if (error || !product) {
    return (
      <div className="product-error-container glass-panel">
        <h2>Oops! Something went wrong</h2>
        <p>{error || 'Product details are unavailable at the moment.'}</p>
        <Link to="/products" className="btn btn-primary">
          <ChevronLeft size={16} />
          <span>Back to shop</span>
        </Link>
      </div>
    );
  }

  const { title, price, description, image, rating, category } = product;

  return (
    <div className="product-details-container">
      {/* Back Button */}
      <Link to="/products" className="back-navigation">
        <ChevronLeft size={16} />
        <span>Back to Products</span>
      </Link>

      {/* Main Details Panel */}
      <div className="product-detail-layout glass-panel">
        {/* Left Side: Product Image Showcase */}
        <div className="product-image-showcase">
          <div className="product-image-box">
            <img src={image} alt={title} className="product-detail-image" />
          </div>
        </div>

        {/* Right Side: Product Details info */}
        <div className="product-info-showcase">
          <span className="details-category-tag">{category}</span>
          <h1 className="details-title">{title}</h1>

          {/* Rating */}
          <div className="details-rating-row">
            <div className="details-stars">{renderStars(rating?.rate || 0)}</div>
            <span className="details-rating-value">{rating?.rate || 0} / 5</span>
            <span className="details-rating-count">({rating?.count || 0} customer reviews)</span>
          </div>

          <div className="details-price-row">
            <span className="details-price">${price.toFixed(2)}</span>
            <span className="stock-status">In Stock</span>
          </div>

          <p className="details-description">{description}</p>

          {/* Quantity and Actions */}
          <div className="details-action-box">
            <div className="quantity-control-wrapper">
              <span className="quantity-label">Quantity:</span>
              <div className="quantity-counter">
                <button className="counter-btn" onClick={handleDecrement} aria-label="Decrease quantity">
                  <Minus size={14} />
                </button>
                <span className="counter-value">{quantity}</span>
                <button className="counter-btn" onClick={handleIncrement} aria-label="Increase quantity">
                  <Plus size={14} />
                </button>
              </div>
            </div>

            <div className="action-buttons-group">
              <button className="btn btn-secondary add-to-cart-action-btn" onClick={handleAddToCart}>
                <ShoppingCart size={18} />
                <span>Add to Cart</span>
              </button>
              <button className="btn btn-primary buy-now-action-btn" onClick={handleBuyNow}>
                <CreditCard size={18} />
                <span>Buy Now</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products list */}
      <section className="related-products-section">
        <h2 className="related-title">You Might Also Like</h2>
        {loadingRelated ? (
          <Spinner />
        ) : relatedProducts.length > 0 ? (
          <div className="related-products-grid">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        ) : (
          <p className="no-related-msg">No related products found.</p>
        )}
      </section>
    </div>
  );
};

export default ProductDetails;
