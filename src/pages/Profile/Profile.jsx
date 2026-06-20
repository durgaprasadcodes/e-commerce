import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Calendar, LogOut, Trash2, ShoppingBag } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import './profile.css';

const Profile = () => {
  const { user, logoutUser } = useAuth();
  const { clearCart, cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  if (!user) return null; // Should be guarded by ProtectedRoute anyway

  return (
    <div className="profile-page-container">
      <h1 className="profile-page-title">My Account</h1>

      <div className="profile-layout">
        {/* Left Side: Avatar and Quick Actions */}
        <div className="profile-card glass-panel text-center">
          <div className="profile-avatar-wrapper">
            <div className="profile-avatar-circle">
              {user.name.charAt(0).toUpperCase()}
            </div>
          </div>
          <h2 className="profile-name">{user.name}</h2>
          <p className="profile-email-sub">{user.email}</p>

          <div className="profile-quick-actions">
            <button className="btn btn-secondary profile-action-btn" onClick={clearCart}>
              <Trash2 size={16} />
              <span>Clear Cart ({cartCount})</span>
            </button>
            
            <button className="btn btn-primary profile-action-btn logout-btn-style" onClick={handleLogout}>
              <LogOut size={16} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Right Side: Detailed Details list */}
        <div className="profile-details-panel glass-panel">
          <h3 className="details-header">Account Details</h3>

          <div className="details-rows-list">
            <div className="detail-info-row">
              <div className="detail-row-icon">
                <User size={18} />
              </div>
              <div className="detail-row-text">
                <span className="detail-label">Full Name</span>
                <span className="detail-value">{user.name}</span>
              </div>
            </div>

            <div className="detail-info-row">
              <div className="detail-row-icon">
                <Mail size={18} />
              </div>
              <div className="detail-row-text">
                <span className="detail-label">Email Address</span>
                <span className="detail-value">{user.email}</span>
              </div>
            </div>

            <div className="detail-info-row">
              <div className="detail-row-icon">
                <Calendar size={18} />
              </div>
              <div className="detail-row-text">
                <span className="detail-label">Joined Date</span>
                <span className="detail-value">{user.joinedDate}</span>
              </div>
            </div>

            <div className="detail-info-row">
              <div className="detail-row-icon">
                <ShoppingBag size={18} />
              </div>
              <div className="detail-row-text">
                <span className="detail-label">Active Cart Items</span>
                <span className="detail-value">{cartCount} items in basket</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
