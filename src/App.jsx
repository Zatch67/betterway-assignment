import React from 'react';
import { CartProvider } from './context/CartContext';
import { useProducts } from './hooks/useProducts';
import Filters from './components/Filters';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import './App.css';

const AppContent = () => {
  const {
    products,
    loading,
    error,
    filters,
    categories,
    updateFilters,
    clearFilters,
  } = useProducts();

  return (
    <div className="app">
      <header className="app-header">
  <h1>Mini E-Commerce</h1>
  <h1 className="center-text">better<span className='way-color'>way</span></h1>
</header>

      <main className="app-main">
        <section className="products-section">
          <Filters
            filters={filters}
            categories={categories}
            onFilterChange={updateFilters}
            onClearFilters={clearFilters}
          />
          <ProductGrid
            products={products}
            loading={loading}
            error={error}
          />
        </section>

        <aside className="cart-section">
          <Cart />
        </aside>
      </main>
    </div>
  );
};

const App = () => {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
};

export default App;