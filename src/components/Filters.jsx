import React from 'react';

const Filters = ({ filters, categories, onFilterChange, onClearFilters }) => {
  const hasActiveFilters = filters.search || filters.category || filters.sortBy;

  return (
    <div className="filters">
      <div className="filters-row">
        <div className="filter-group">
          <label htmlFor="search">Search</label>
          <input
            id="search"
            type="text"
            placeholder="Search products..."
            value={filters.search}
            onChange={(e) => onFilterChange({ search: e.target.value })}
            className="filter-input"
          />
        </div>

        <div className="filter-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={filters.category}
            onChange={(e) => onFilterChange({ category: e.target.value })}
            className="filter-select"
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="sort">Sort by Price</label>
          <select
            id="sort"
            value={filters.sortBy}
            onChange={(e) => onFilterChange({ sortBy: e.target.value })}
            className="filter-select"
          >
            <option value="">Default</option>
            <option value="price-low">Low → High</option>
            <option value="price-high">High → Low</option>
          </select>
        </div>

        {hasActiveFilters && (
          <button onClick={onClearFilters} className="clear-filters-btn">
            Clear Filters
          </button>
        )}
      </div>
    </div>
  );
};

export default Filters;