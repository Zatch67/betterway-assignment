import React, { memo, useCallback } from 'react';
import ProductCard from './ProductCard';
import EmptyState from './EmptyState';
import { useCartContext } from '../context/CartContext';

const ProductGrid = memo(({ products, loading, error }) => {
  const { addItem, getItemQuantity } = useCartContext();

  const handleAddToCart = useCallback((product) => {
    addItem({
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
      stock: product.stock,
    });
  }, [addItem]);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <EmptyState
        icon="⚠️"
        title="Error Loading Products"
        message={error}
      />
    );
  }

  if (products.length === 0) {
    return (
      <EmptyState
        icon="🔍"
        title="No Products Found"
        message="Try adjusting your search or filter criteria"
      />
    );
  }

  return (
    <div className="product-grid">
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={handleAddToCart}
          cartQuantity={getItemQuantity(product.id)}
        />
      ))}
    </div>
  );
});

ProductGrid.displayName = 'ProductGrid';

export default ProductGrid;