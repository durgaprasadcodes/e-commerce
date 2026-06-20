import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, CheckSquare, CreditCard, ChevronRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import './checkout.css';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  // Form states
  const [formData, setFormData] = useState({
    fullName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    phoneNumber: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const tempErrors = {};
    const phoneRegex = /^\+?[0-9\s-]{8,15}$/;
    const zipRegex = /^[0-9a-zA-Z\s-]{3,10}$/;

    if (!formData.fullName.trim()) tempErrors.fullName = 'Full Name is required.';
    if (!formData.address.trim()) tempErrors.address = 'Shipping Address is required.';
    if (!formData.city.trim()) tempErrors.city = 'City is required.';
    if (!formData.state.trim()) tempErrors.state = 'State or Province is required.';
    
    if (!formData.zipCode.trim()) {
      tempErrors.zipCode = 'ZIP / Postal code is required.';
    } else if (!zipRegex.test(formData.zipCode)) {
      tempErrors.zipCode = 'Please enter a valid ZIP code.';
    }

    if (!formData.phoneNumber.trim()) {
      tempErrors.phoneNumber = 'Phone number is required.';
    } else if (!phoneRegex.test(formData.phoneNumber)) {
      tempErrors.phoneNumber = 'Please enter a valid phone number.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      showToast('Please correct form validation errors.', 'error');
      return;
    }

    setIsSubmitting(true);

    // Simulate payment process delay
    setTimeout(() => {
      setIsSubmitting(false);
      
      // Save details to sessionStorage to pass to success screen
      sessionStorage.setItem('lastOrderSummary', JSON.stringify({
        itemsCount: cartItems.length,
        totalAmount: cartTotal,
        customerName: formData.fullName,
        deliveryAddress: `${formData.address}, ${formData.city}, ${formData.state} - ${formData.zipCode}`,
        orderId: `ORD-${Date.now().toString().slice(-8).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`
      }));

      clearCart(); // Empty the cart
      showToast('Order placed successfully!', 'success');
      navigate('/success');
    }, 1500);
  };

  if (cartItems.length === 0) {
    return (
      <div className="checkout-empty-container glass-panel">
        <h2>Your Shopping Cart is Empty</h2>
        <p>You cannot checkout because you do not have any items in your shopping cart.</p>
        <Link to="/products" className="btn btn-primary">
          <ArrowLeft size={16} />
          <span>Browse Products</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="checkout-page-container">
      {/* Navigation Breadcrumb */}
      <div className="checkout-breadcrumb">
        <Link to="/cart">Cart</Link>
        <ChevronRight size={14} className="breadcrumb-arrow" />
        <span>Checkout Details</span>
      </div>

      <h1 className="checkout-page-title">Shipping & Order Checkout</h1>

      <div className="checkout-layout">
        {/* Left Side: Shipping Address Input Form */}
        <form className="shipping-form-section glass-panel" onSubmit={handlePlaceOrder}>
          <h3 className="section-subtitle">Shipping Address</h3>

          <div className="form-double-col">
            <div className="form-group">
              <label className="form-label" htmlFor="fullName">Full Name</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                className="form-input"
                placeholder="John Doe"
                value={formData.fullName}
                onChange={handleInputChange}
                disabled={isSubmitting}
              />
              {errors.fullName && <span className="validation-error-msg">{errors.fullName}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="phoneNumber">Phone Number</label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                className="form-input"
                placeholder="+1 555-0199"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                disabled={isSubmitting}
              />
              {errors.phoneNumber && <span className="validation-error-msg">{errors.phoneNumber}</span>}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="address">Address Line</label>
            <input
              type="text"
              id="address"
              name="address"
              className="form-input"
              placeholder="123 Main St, Apt 4B"
              value={formData.address}
              onChange={handleInputChange}
              disabled={isSubmitting}
            />
            {errors.address && <span className="validation-error-msg">{errors.address}</span>}
          </div>

          <div className="form-triple-col">
            <div className="form-group">
              <label className="form-label" htmlFor="city">City</label>
              <input
                type="text"
                id="city"
                name="city"
                className="form-input"
                placeholder="New York"
                value={formData.city}
                onChange={handleInputChange}
                disabled={isSubmitting}
              />
              {errors.city && <span className="validation-error-msg">{errors.city}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="state">State</label>
              <input
                type="text"
                id="state"
                name="state"
                className="form-input"
                placeholder="NY"
                value={formData.state}
                onChange={handleInputChange}
                disabled={isSubmitting}
              />
              {errors.state && <span className="validation-error-msg">{errors.state}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="zipCode">ZIP Code</label>
              <input
                type="text"
                id="zipCode"
                name="zipCode"
                className="form-input"
                placeholder="10001"
                value={formData.zipCode}
                onChange={handleInputChange}
                disabled={isSubmitting}
              />
              {errors.zipCode && <span className="validation-error-msg">{errors.zipCode}</span>}
            </div>
          </div>

          {/* Dummy payment notification */}
          <div className="payment-notice-box">
            <CheckSquare size={18} className="payment-notice-icon" />
            <span>Pay on Delivery: cash, card or mobile wallet upon arrival.</span>
          </div>

          <button
            type="submit"
            className="btn btn-primary place-order-submit-btn"
            disabled={isSubmitting}
          >
            <CreditCard size={18} />
            <span>{isSubmitting ? 'Processing Payment...' : 'Place Order'}</span>
          </button>
        </form>

        {/* Right Side: Order Summary */}
        <div className="order-summary-section glass-panel">
          <h3 className="section-subtitle">Items in Order</h3>

          <div className="checkout-items-list">
            {cartItems.map((item) => (
              <div key={item.id} className="checkout-item-row">
                <img src={item.image} alt={item.title} className="checkout-item-img" />
                <div className="checkout-item-details">
                  <span className="checkout-item-title">{item.title}</span>
                  <div className="checkout-item-price-row">
                    <span className="checkout-item-qty">Qty: {item.quantity}</span>
                    <span className="checkout-item-cost">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="checkout-calculation-list">
            <div className="calc-row">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="calc-row">
              <span>Shipping & Delivery</span>
              <span className="shipping-free">FREE</span>
            </div>
            <div className="calc-total-row">
              <span>Grand Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
