import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CheckCircle, ShoppingBag, ClipboardList, MapPin, User, ChevronRight } from 'lucide-react';
import './checkout.css';

const Success = () => {
  const navigate = useNavigate();
  const [orderInfo, setOrderInfo] = useState(null);

  useEffect(() => {
    // Read transaction metadata from sessionStorage
    const lastOrder = sessionStorage.getItem('lastOrderSummary');
    if (lastOrder) {
      setOrderInfo(JSON.parse(lastOrder));
    } else {
      // If accessed directly without an order, redirect to Home
      navigate('/', { replace: true });
    }

    // Clean up order summary from session storage upon unmounting
    return () => {
      sessionStorage.removeItem('lastOrderSummary');
    };
  }, [navigate]);

  if (!orderInfo) return null;

  return (
    <div className="success-page-container">
      <div className="success-card glass-panel text-center">
        {/* Animated Check icon */}
        <div className="success-icon-wrapper">
          <CheckCircle size={80} className="success-check-icon" />
        </div>

        <h1 className="success-title">Order Placed Successfully!</h1>
        <p className="success-subtitle">Thank you for your purchase. Your order has been registered and is being processed.</p>

        {/* Order Details Receipt Box */}
        <div className="success-receipt-box">
          <div className="receipt-row header">
            <span>Receipt Details</span>
            <span className="order-id-label">{orderInfo.orderId}</span>
          </div>

          <div className="receipt-details-list">
            <div className="receipt-detail-item">
              <User size={16} className="receipt-icon" />
              <div className="receipt-text">
                <span className="receipt-label">Recipient Name</span>
                <span className="receipt-val">{orderInfo.customerName}</span>
              </div>
            </div>

            <div className="receipt-detail-item">
              <MapPin size={16} className="receipt-icon" />
              <div className="receipt-text">
                <span className="receipt-label">Shipping Address</span>
                <span className="receipt-val">{orderInfo.deliveryAddress}</span>
              </div>
            </div>

            <div className="receipt-detail-item">
              <ClipboardList size={16} className="receipt-icon" />
              <div className="receipt-text">
                <span className="receipt-label">Payment Mode</span>
                <span className="receipt-val">Pay on Delivery (COD)</span>
              </div>
            </div>
          </div>

          <div className="receipt-total-row">
            <span>Total Amount Paid</span>
            <span className="receipt-total-val">${orderInfo.totalAmount.toFixed(2)}</span>
          </div>
        </div>

        {/* CTA Actions */}
        <div className="success-actions">
          <Link to="/products" className="btn btn-primary continue-btn">
            <ShoppingBag size={18} />
            <span>Continue Shopping</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Success;
