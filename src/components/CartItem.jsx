import React from 'react';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  const { id, title, price, quantity, stock, thumbnail } = item;

  return (
    <div className="cart-item">
      <img src={thumbnail} alt={title} className="cart-item-image" />
      
      <div className="cart-item-details">
        <h4 className="cart-item-title">{title}</h4>
        <p className="cart-item-price">${price.toFixed(2)}</p>
      </div>

      <div className="cart-item-quantity">
        <button
          className="quantity-btn"
          onClick={() => onUpdateQuantity(id, quantity - 1)}
          aria-label="Decrease quantity"
        >
          −
        </button>
        
        <span className="quantity-value">{quantity}</span>
        
        <button
          className="quantity-btn"
          onClick={() => onUpdateQuantity(id, quantity + 1)}
          disabled={quantity >= stock}
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>

      <p className="cart-item-subtotal">
        ${(price * quantity).toFixed(2)}
      </p>

      <button
        className="remove-btn"
        onClick={() => onRemove(id)}
        aria-label="Remove item"
      >
        ✕
      </button>
    </div>
  );
};

export default CartItem;