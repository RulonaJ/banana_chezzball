import React from 'react';
import { useCart } from '../../contexts/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="cart-item">
      <div className="cart-item-img">
        <img src={item.imageUrl} alt={item.name} />
      </div>

      <div className="cart-item-info">
        <h4>{item.name}</h4>
        <p>
          {item.flavor} • {item.size} Box • {item.pieces} pcs
        </p>

        <div className="cart-item-actions">
          <div className="qty-control">
            <button
              type="button"
              className="qty-btn"
              onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
            >
              -
            </button>
            <span className="qty-num">{item.quantity}</span>
            <button
              type="button"
              className="qty-btn"
              onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
            >
              +
            </button>
          </div>

          <button
            type="button"
            className="remove-btn"
            onClick={() => removeItem(item.cartItemId)}
          >
            Remove
          </button>
        </div>
      </div>

      <div className="cart-item-price">PHP {item.price * item.quantity}</div>
    </div>
  );
};

export default CartItem;
