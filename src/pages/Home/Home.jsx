import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles, ShoppingBag } from 'lucide-react';
import { fetchProducts } from '../../services/api';
import ProductCard from '../../components/ProductCard/ProductCard';
import { SkeletonGrid } from '../../components/Loader/Loader';
import './home.css';

const HERO_SLIDES = [
  {
    id: 1,
    title: 'Ultimate Tech Upgrade',
    subtitle: 'Get up to 40% off on top-tier electronics, smart gadgets & audio.',
    bg: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
    cta: 'Explore Electronics',
    link: '/products?category=electronics',
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&q=80', // Premium Smart Watch
  },
  {
    id: 2,
    title: 'Modern Fashion Statements',
    subtitle: 'Revamp your wardrobe with exclusive apparel and trendy streetwear.',
    bg: 'linear-gradient(135deg, #1a2332 0%, #0d1117 100%)',
    cta: 'Browse Clothing',
    link: '/products',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80', // Elegant Suits/Dress
  },
  {
    id: 3,
    title: 'Timeless Elegance & Shine',
    subtitle: 'Discover high-quality jewelry & crafted rings at unbeatable prices.',
    bg: 'linear-gradient(135deg, #2d1b08 0%, #150d04 100%)',
    cta: 'View Jewelry',
    link: '/products?category=jewelery',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80', // Premium Jewelry
  },
];

const OFFER_CARDS = [
  {
    id: 1,
    title: 'Trending Electronics',
    tagline: 'Under $100 deals',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80',
    link: '/products?category=electronics',
  },
  {
    id: 2,
    title: 'Premium Jewelry',
    tagline: 'Up to 30% Off',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=300&q=80',
    link: '/products?category=jewelery',
  },
  {
    id: 3,
    title: 'Men\'s Wardrobe',
    tagline: 'New Season Style',
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=300&q=80',
    link: '/products?category=men\'s clothing',
  },
  {
    id: 4,
    title: 'Women\'s Wardrobe',
    tagline: 'Best Selling Items',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=300&q=80',
    link: '/products?category=women\'s clothing',
  },
];

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Infinite Carousel logic
  const [activeSlide, setActiveSlide] = useState(0);
  const slideInterval = useRef(null);

  const startSlideTimer = () => {
    stopSlideTimer();
    slideInterval.current = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
  };

  const stopSlideTimer = () => {
    if (slideInterval.current) {
      clearInterval(slideInterval.current);
    }
  };

  useEffect(() => {
    startSlideTimer();
    return () => stopSlideTimer();
  }, []);

  const handlePrevSlide = () => {
    stopSlideTimer();
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
    startSlideTimer();
  };

  const handleNextSlide = () => {
    stopSlideTimer();
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    startSlideTimer();
  };

  // Fetch featured products (limit to 8 with good ratings)
  useEffect(() => {
    const loadFeaturedProducts = async () => {
      try {
        const products = await fetchProducts();
        // Sort by rating count/rate to display popular ones
        const sorted = [...products]
          .sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
          .slice(0, 8);
        setFeaturedProducts(sorted);
      } catch (error) {
        console.error('Failed to load featured products', error);
      } finally {
        setLoading(false);
      }
    };
    loadFeaturedProducts();
  }, []);

  return (
    <div className="home-page-wrapper">
      {/* Hero Banner Infinite Carousel */}
      <section className="hero-carousel-section">
        <div className="carousel-viewport">
          {HERO_SLIDES.map((slide, index) => (
            <div
              key={slide.id}
              className={`carousel-slide ${index === activeSlide ? 'active' : ''}`}
              style={{ background: slide.bg }}
            >
              <div className="carousel-slide-content-wrapper">
                <div className="carousel-slide-content glass-panel">
                  <span className="hero-tagline">
                    <Sparkles size={16} className="hero-icon" />
                    <span>EXCLUSIVE OFFER</span>
                  </span>
                  <h1 className="hero-title">{slide.title}</h1>
                  <p className="hero-subtitle">{slide.subtitle}</p>
                  <Link to={slide.link} className="btn btn-primary hero-cta-btn">
                    <span>{slide.cta}</span>
                    <ArrowRight size={18} />
                  </Link>
                </div>

                <div className="carousel-slide-image-box">
                  <img src={slide.image} alt={slide.title} className="carousel-slide-hero-img" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Nav Buttons */}
        <button className="carousel-nav-btn prev-btn" onClick={handlePrevSlide} aria-label="Previous slide">
          <ChevronLeft size={24} />
        </button>
        <button className="carousel-nav-btn next-btn" onClick={handleNextSlide} aria-label="Next slide">
          <ChevronRight size={24} />
        </button>

        {/* Carousel Indicators */}
        <div className="carousel-dots">
          {HERO_SLIDES.map((_, index) => (
            <button
              key={index}
              className={`carousel-dot ${index === activeSlide ? 'active' : ''}`}
              onClick={() => {
                stopSlideTimer();
                setActiveSlide(index);
                startSlideTimer();
              }}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Offer Cards Section */}
      <section className="offer-cards-section">
        <div className="offer-cards-grid">
          {OFFER_CARDS.map((offer) => (
            <Link to={offer.link} key={offer.id} className="offer-card glass-panel glass-panel-hover">
              <h3 className="offer-card-title">{offer.title}</h3>
              <div className="offer-card-image-wrapper">
                <img src={offer.image} alt={offer.title} className="offer-card-img" />
              </div>
              <div className="offer-card-footer">
                <span className="offer-tag">{offer.tagline}</span>
                <span className="offer-shop-now">Shop Now</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Categories Row Section */}
      <section className="home-categories-section">
        <h2 className="section-title">Shop by Category</h2>
        <div className="category-bubble-list">
          <Link to="/products?category=electronics" className="category-bubble glass-panel glass-panel-hover">
            <span className="bubble-emoji">💻</span>
            <span className="bubble-text">Electronics</span>
          </Link>
          <Link to="/products?category=jewelery" className="category-bubble glass-panel glass-panel-hover">
            <span className="bubble-emoji">✨</span>
            <span className="bubble-text">Jewelry</span>
          </Link>
          <Link to="/products?category=men's clothing" className="category-bubble glass-panel glass-panel-hover">
            <span className="bubble-emoji">👔</span>
            <span className="bubble-text">Men's Clothing</span>
          </Link>
          <Link to="/products?category=women's clothing" className="category-bubble glass-panel glass-panel-hover">
            <span className="bubble-emoji">👗</span>
            <span className="bubble-text">Women's Clothing</span>
          </Link>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-products-section">
        <div className="featured-header">
          <h2 className="section-title">Best Sellers & Popular Pick</h2>
          <Link to="/products" className="view-all-link">
            <span>View All Products</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <SkeletonGrid count={8} />
        ) : (
          <div className="featured-products-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
