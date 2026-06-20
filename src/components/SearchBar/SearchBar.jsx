import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { fetchProducts } from '../../services/api';
import './search-bar.css';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Debounce the query: update debouncedQuery after 200ms of no changes
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(query);
    }, 250);

    return () => {
      clearTimeout(handler);
    };
  }, [query]);

  // Fetch products once to filter locally
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchProducts();
        setProducts(data);
      } catch (error) {
        console.error('Failed to load products for search autocomplete', error);
      }
    };
    loadProducts();
  }, []);

  // Filter products when debounced query changes
  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setSuggestions([]);
      return;
    }

    setIsLoading(true);
    const filtered = products.filter((product) =>
      product.title.toLowerCase().includes(debouncedQuery.toLowerCase())
    );
    setSuggestions(filtered);
    setIsLoading(false);
  }, [debouncedQuery, products]);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/products?search=${encodeURIComponent(query.trim())}`);
      setShowDropdown(false);
    }
  };

  const handleSuggestionClick = (productId) => {
    navigate(`/product/${productId}`);
    setQuery('');
    setShowDropdown(false);
  };

  const handleClearInput = () => {
    setQuery('');
    setSuggestions([]);
  };

  return (
    <div className="search-bar-wrapper" ref={dropdownRef}>
      <form className="search-form" onSubmit={handleSearchSubmit}>
        <input
          type="text"
          className="search-input"
          placeholder="Search products..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowDropdown(true);
          }}
          onFocus={() => setShowDropdown(true)}
        />
        {query && (
          <button type="button" className="search-clear-btn" onClick={handleClearInput}>
            <X size={18} />
          </button>
        )}
        <button type="submit" className="search-submit-btn">
          <Search size={18} />
        </button>
      </form>

      {showDropdown && query.trim() !== '' && (
        <div className="suggestions-dropdown glass-panel">
          {isLoading ? (
            <div className="suggestions-status">Searching...</div>
          ) : suggestions.length > 0 ? (
            <ul className="suggestions-list">
              {suggestions.slice(0, 6).map((item) => (
                <li
                  key={item.id}
                  className="suggestion-item"
                  onClick={() => handleSuggestionClick(item.id)}
                >
                  <img src={item.image} alt={item.title} className="suggestion-img" />
                  <div className="suggestion-details">
                    <span className="suggestion-title">{item.title}</span>
                    <span className="suggestion-price">${item.price.toFixed(2)}</span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="suggestions-status no-results">No products found</div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
