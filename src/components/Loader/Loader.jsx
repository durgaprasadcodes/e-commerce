import React from 'react';
import './loader.css';

export const Spinner = ({ size = 'medium' }) => {
  return (
    <div className="spinner-container">
      <div className={`spinner spinner-${size}`} />
    </div>
  );
};

export const SkeletonProductCard = () => {
  return (
    <div className="skeleton-card glass-panel">
      <div className="skeleton skeleton-rect" />
      <div className="skeleton-details">
        <div className="skeleton skeleton-title" />
        <div className="skeleton skeleton-text" style={{ width: '40%' }} />
        <div className="skeleton skeleton-text" style={{ width: '60%' }} />
        <div className="skeleton skeleton-btn" />
      </div>
    </div>
  );
};

export const SkeletonGrid = ({ count = 8 }) => {
  return (
    <div className="skeleton-grid">
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonProductCard key={index} />
      ))}
    </div>
  );
};

export const SkeletonDetail = () => {
  return (
    <div className="skeleton-detail-container">
      <div className="skeleton skeleton-rect skeleton-detail-img" />
      <div className="skeleton-detail-info">
        <div className="skeleton skeleton-title" style={{ width: '80%', height: '2.5rem' }} />
        <div className="skeleton skeleton-text" style={{ width: '30%', height: '1.5rem' }} />
        <div className="skeleton skeleton-text" style={{ width: '40%', height: '2rem' }} />
        <div className="skeleton skeleton-text" style={{ height: '5rem' }} />
        <div className="skeleton-detail-actions">
          <div className="skeleton skeleton-btn" style={{ width: '120px', height: '40px' }} />
          <div className="skeleton skeleton-btn" style={{ width: '120px', height: '40px' }} />
        </div>
      </div>
    </div>
  );
};
