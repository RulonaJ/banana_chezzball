import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import CartItem from '../components/UI/CartItem';

const Cart = () => {
  const { items, subtotal, clearCart } = useCart();
  const shipping = items.length > 0 ? 50 : 0;
  const total = subtotal + shipping;
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <div className="page-label bbq">Cart Page</div>

      <section className="cart-page">
        <h2>Your Cart</h2>

        <div className="cart-layout">
          <div className="cart-items">
            {items.length === 0 ? (
              <div className="empty-state">
                <h3>Your cart is empty.</h3>
                <p>Pick a flavor and build your own snack box.</p>
                <Link to="/products" className="btn-primary">
                  Continue Shopping
                </Link>
              </div>
            ) : (
              <>
                {items.map((item) => (
                  <CartItem key={item.cartItemId} item={item} />
                ))}

                <div className="cart-actions">
                  <Link to="/products" className="btn-outline">
                    Add More Items
                  </Link>
                  <button type="button" className="btn-outline" onClick={clearCart}>
                    Clear Cart
                  </button>
                </div>
              </>
            )}
          </div>

          <aside className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal ({itemCount} items)</span>
              <span>PHP {subtotal}</span>
            </div>
            <div className="summary-row">
              <span>Shipping Fee</span>
              <span>PHP {shipping}</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>PHP {total}</span>
            </div>

            {items.length > 0 ? (
              <Link to="/checkout" className="checkout-btn">
                Proceed to Checkout
              </Link>
            ) : (
              <Link to="/products" className="checkout-btn">
                Browse Products
              </Link>
            )}

            <p className="login-note">Log in before checkout to save your order details.</p>
          </aside>
        </div>
      </section>
    </>
  );
};

export default Cart;
