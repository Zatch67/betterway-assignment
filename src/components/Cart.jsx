import React from 'react';
import CartItem from './CartItem';
import EmptyState from './EmptyState';
import { useCartContext } from '../context/CartContext';

const Cart = () => {
  const { items, totalItems, totalPrice, updateQuantity, removeItem } = useCartContext();

  return (
    <div className="cart">
      <div className="cart-header">
        <h2>Shopping Cart</h2>
        <span className="cart-count">{totalItems} items</span>
      </div>

      <div className="cart-content">
        {items.length === 0 ? (
          <EmptyState
            icon="🛒"
            title="Your Cart is Empty"
            message="Add some products to get started"
          />
        ) : (
          <>
            <div className="cart-items">
              {items.map(item => (
                <CartItem
                  key={item.id}
                  item={item}
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeItem}
                />
              ))}
            </div>

            <div className="cart-summary">
              <div className="summary-row">
                <span>Total Items:</span>
                <span>{totalItems}</span>
              </div>
              <div className="summary-row total">
                <span>Total Price:</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;