import React, { memo } from 'react';

const ProductCard = memo(({ product, onAddToCart, cartQuantity }) => {
  const { title, price, category, stock, thumbnail } = product;
  const inStock = stock > 0;
  const isMaxQuantity = cartQuantity >= stock;

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={thumbnail} alt={title} loading="lazy" />
      </div>
      
      <div className="product-info">
        <span className="product-category">{category}</span>
        <h3 className="product-title">{title}</h3>
        <p className="product-price">${price.toFixed(2)}</p>
        
        <div className="product-stock">
          <span className={`stock-badge ${inStock ? 'in-stock' : 'out-of-stock'}`}>
            {inStock ? `In Stock (${stock})` : 'Out of Stock'}
          </span>
        </div>

        {cartQuantity > 0 && (
          <p className="cart-quantity-indicator">{cartQuantity} in cart</p>
        )}

        <button
          className="add-to-cart-btn"
          onClick={() => onAddToCart(product)}
          disabled={!inStock || isMaxQuantity}
        >
          {!inStock 
            ? 'Out of Stock' 
            : isMaxQuantity 
              ? 'Max Reached' 
              : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;