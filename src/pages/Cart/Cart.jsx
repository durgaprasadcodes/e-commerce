import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, Plus, Minus, ArrowLeft, CreditCard } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import './cart.css';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, clearCart, cartTotal, cartCount } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (cartItems.length === 0) {
    return (
      <div className="empty-cart-container glass-panel">
        <div className="empty-cart-icon-wrapper">
          <ShoppingBag size={64} className="empty-cart-icon" />
        </div>
        <h2>Your Shopping Cart is Empty</h2>
        <p>Before you checkout, you must add some items to your shopping cart. You will find lots of interesting products on our "Products" page.</p>
        <Link to="/products" className="btn btn-primary start-shopping-btn">
          <ArrowLeft size={16} />
          <span>Start Shopping</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page-container">
      <h1 className="cart-page-title">Shopping Cart</h1>

      <div className="cart-layout">
        {/* Left Side: Items list */}
        <div className="cart-items-section glass-panel">
          <div className="cart-header-row">
            <span>Product Details</span>
            <span className="desktop-only text-center">Quantity</span>
            <span className="desktop-only text-right">Price</span>
          </div>

          <div className="cart-items-list">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item-row">
                {/* Product Thumbnail & title */}
                <div className="cart-item-info">
                  <div className="cart-item-img-container">
                    <img src={item.image} alt={item.title} className="cart-item-img" />
                  </div>
                  <div className="cart-item-details">
                    <Link to={`/product/${item.id}`} className="cart-item-title">
                      {item.title}
                    </Link>
                    <span className="cart-item-category">{item.category}</span>
                    <button className="remove-item-btn" onClick={() => removeFromCart(item.id)}>
                      <Trash2 size={14} />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>

                {/* Mobile Specific Quantity/Price layout row */}
                <div className="cart-item-actions-mobile mobile-only">
                  <div className="quantity-counter small">
                    <button className="counter-btn" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                      <Minus size={12} />
                    </button>
                    <span className="counter-value">{item.quantity}</span>
                    <button className="counter-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                      <Plus size={12} />
                    </button>
                  </div>
                  <span className="cart-item-row-price">${(item.price * item.quantity).toFixed(2)}</span>
                </div>

                {/* Desktop Specific Quantity */}
                <div className="cart-item-quantity desktop-only">
                  <div className="quantity-counter small">
                    <button className="counter-btn" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                      <Minus size={12} />
                    </button>
                    <span className="counter-value">{item.quantity}</span>
                    <button className="counter-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                      <Plus size={12} />
                    </button>
                  </div>
                </div>

                {/* Desktop Specific Price */}
                <div className="cart-item-total desktop-only text-right">
                  <span className="cart-item-row-price">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Cart actions row */}
          <div className="cart-actions-footer">
            <Link to="/products" className="continue-shopping-link">
              <ArrowLeft size={16} />
              <span>Continue Shopping</span>
            </Link>
            <button className="clear-cart-action-btn" onClick={clearCart}>
              Clear Shopping Cart
            </button>
          </div>
        </div>

        {/* Right Side: Total Summary Panel */}
        <div className="cart-summary-section glass-panel">
          <h3 className="summary-title">Order Summary</h3>
          
          <div className="summary-rows-group">
            <div className="summary-row">
              <span>Items Total ({cartCount})</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping & Handling</span>
              <span className="shipping-free">FREE</span>
            </div>
            <div className="summary-row tax-row">
              <span>Estimated Tax</span>
              <span>$0.00</span>
            </div>
            <div className="summary-total-row">
              <span>Order Total:</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
          </div>

          <button className="btn btn-primary checkout-btn" onClick={handleCheckout}>
            <CreditCard size={18} />
            <span>Proceed to Checkout</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
