import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, SlidersHorizontal, ArrowUpDown, X } from 'lucide-react';
import { fetchProducts, fetchCategories } from '../../services/api';
import ProductCard from '../../components/ProductCard/ProductCard';
import { SkeletonGrid } from '../../components/Loader/Loader';
import './products.css';

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filter States
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [priceRange, setPriceRange] = useState(1000);
  const [maxPriceLimit, setMaxPriceLimit] = useState(1000);
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Sync state with URL params
  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'all');
    setSearchQuery(searchParams.get('search') || '');
  }, [searchParams]);

  // Load all products and categories
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [productsData, categoriesData] = await Promise.all([
          fetchProducts(),
          fetchCategories(),
        ]);
        
        setProducts(productsData);
        setCategories(categoriesData);

        // Calculate max price from available products to set dynamic range slider limit
        if (productsData.length > 0) {
          const highestPrice = Math.ceil(Math.max(...productsData.map((p) => p.price)));
          setMaxPriceLimit(highestPrice);
          setPriceRange(highestPrice);
        }
      } catch (error) {
        console.error('Failed to load products page data', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // Filter and Sort Logic
  useEffect(() => {
    let result = [...products];

    // Category Filter
    if (selectedCategory && selectedCategory !== 'all') {
      result = result.filter((p) => p.category.toLowerCase() === selectedCategory.toLowerCase());
    }

    // Search Query Filter
    if (searchQuery) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Price Filter
    result = result.filter((p) => p.price <= priceRange);

    // Sorting
    if (sortBy === 'price-low-high') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high-low') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
    }

    setFilteredProducts(result);
  }, [products, selectedCategory, priceRange, sortBy, searchQuery]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    
    // Update URL Params
    const newParams = new URLSearchParams(searchParams);
    if (category === 'all') {
      newParams.delete('category');
    } else {
      newParams.set('category', category);
    }
    setSearchParams(newParams);
    setShowMobileFilters(false);
  };

  const handleClearFilters = () => {
    setSelectedCategory('all');
    setPriceRange(maxPriceLimit);
    setSortBy('featured');
    setSearchQuery('');
    
    setSearchParams({});
  };

  return (
    <div className="products-page-container">
      {/* Title / Search Banner info */}
      <div className="products-header-banner">
        <div>
          <h1 className="products-page-title">
            {selectedCategory === 'all'
              ? 'All Products'
              : selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}
          </h1>
          {searchQuery && (
            <p className="search-results-info">
              Showing results for "<strong>{searchQuery}</strong>"
            </p>
          )}
        </div>

        {/* Toolbar */}
        <div className="products-toolbar">
          <button
            className="btn btn-secondary filter-toggle-btn mobile-only"
            onClick={() => setShowMobileFilters(true)}
          >
            <Filter size={18} />
            <span>Filters</span>
          </button>

          <div className="sort-wrapper">
            <label htmlFor="sort-select" className="sort-label">
              <ArrowUpDown size={16} />
              <span>Sort By:</span>
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select-dropdown"
            >
              <option value="featured">Best Match</option>
              <option value="price-low-high">Price: Low to High</option>
              <option value="price-high-low">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      <div className="products-main-layout">
        {/* Sidebar Filters (Desktop) */}
        <aside className="filters-sidebar glass-panel desktop-only">
          <div className="sidebar-section-header">
            <h3>Filters</h3>
            <button className="clear-filters-link" onClick={handleClearFilters}>
              Reset All
            </button>
          </div>

          {/* Categories */}
          <div className="filter-group-item">
            <h4>Categories</h4>
            <div className="filter-options-list">
              <button
                className={`filter-option-btn ${selectedCategory === 'all' ? 'active' : ''}`}
                onClick={() => handleCategoryChange('all')}
              >
                All Categories
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`filter-option-btn ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => handleCategoryChange(cat)}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="filter-group-item">
            <div className="price-slider-header">
              <h4>Max Price</h4>
              <span className="price-val">${priceRange}</span>
            </div>
            <input
              type="range"
              min="0"
              max={maxPriceLimit}
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="price-slider-input"
            />
            <div className="slider-limits">
              <span>$0</span>
              <span>${maxPriceLimit}</span>
            </div>
          </div>
        </aside>

        {/* Mobile Filters Slide-Out */}
        <div className={`mobile-filters-drawer ${showMobileFilters ? 'active' : ''}`}>
          <div className="drawer-header">
            <h3>Refine Results</h3>
            <button className="close-drawer-btn" onClick={() => setShowMobileFilters(false)}>
              <X size={24} />
            </button>
          </div>
          
          <div className="drawer-body">
            {/* Categories */}
            <div className="filter-group-item">
              <h4>Categories</h4>
              <div className="filter-options-list">
                <button
                  className={`filter-option-btn ${selectedCategory === 'all' ? 'active' : ''}`}
                  onClick={() => handleCategoryChange('all')}
                >
                  All Categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    className={`filter-option-btn ${selectedCategory === cat ? 'active' : ''}`}
                    onClick={() => handleCategoryChange(cat)}
                  >
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="filter-group-item">
              <div className="price-slider-header">
                <h4>Max Price</h4>
                <span className="price-val">${priceRange}</span>
              </div>
              <input
                type="range"
                min="0"
                max={maxPriceLimit}
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="price-slider-input"
              />
              <div className="slider-limits">
                <span>$0</span>
                <span>${maxPriceLimit}</span>
              </div>
            </div>

            <button className="btn btn-primary apply-filters-btn" onClick={() => setShowMobileFilters(false)}>
              Apply Filters
            </button>
            <button className="btn btn-secondary reset-filters-btn" onClick={() => { handleClearFilters(); setShowMobileFilters(false); }}>
              Reset Filters
            </button>
          </div>
        </div>
        <div className={`mobile-drawer-overlay ${showMobileFilters ? 'active' : ''}`} onClick={() => setShowMobileFilters(false)} />

        {/* Product Grid Area */}
        <div className="products-grid-section">
          {loading ? (
            <SkeletonGrid count={9} />
          ) : filteredProducts.length > 0 ? (
            <div className="products-main-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="no-products-found glass-panel">
              <SlidersHorizontal size={48} className="no-products-icon" />
              <h3>No Products Match Your Criteria</h3>
              <p>Try clearing some filters, widening your price range, or searching for another term.</p>
              <button className="btn btn-primary" onClick={handleClearFilters}>
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
