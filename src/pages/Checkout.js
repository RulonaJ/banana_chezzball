import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { placeOrder } from '../services/api';

const Checkout = () => {
  const { user } = useAuth();
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    phone: user?.phone || '',
    address: '',
    city: '',
    province: '',
    zip: '',
    notes: '',
  });

  const shippingFee = items.length > 0 ? 50 : 0;
  const total = subtotal + shippingFee;

  const summaryItems = useMemo(
    () =>
      items.map((item) => ({
        productId: item.id,
        name: item.name,
        flavor: item.flavor,
        size: item.size,
        pieces: item.pieces,
        imageUrl: item.imageUrl,
        quantity: item.quantity,
        price: item.price,
      })),
    [items]
  );

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (items.length === 0) {
      setError('Your cart is empty.');
      return;
    }

    if (!user) {
      navigate('/login', { state: { from: { pathname: '/checkout' } } });
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const order = await placeOrder({
        customerId: user.id,
        customerName: user.name,
        customerEmail: user.email,
        shippingAddress: form,
        paymentMethod,
        items: summaryItems,
        subtotal,
        shippingFee,
        total,
      });

      clearCart();
      navigate('/order-confirmation', { state: { order } });
    } catch (caughtError) {
      setError(caughtError.message || 'Unable to place your order.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="page-label cheese">Checkout Page</div>

      <section className="checkout-page">
        <h2>Checkout</h2>

        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <div className="form-section-title">Shipping Information</div>

            <div className="form-row">
              <div className="form-group">
                <label>First Name</label>
                <input value={form.firstName} onChange={updateField('firstName')} required />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input value={form.lastName} onChange={updateField('lastName')} required />
              </div>
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input value={form.phone} onChange={updateField('phone')} required />
            </div>

            <div className="form-group">
              <label>Complete Address</label>
              <input value={form.address} onChange={updateField('address')} required />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>City / Municipality</label>
                <input value={form.city} onChange={updateField('city')} required />
              </div>
              <div className="form-group">
                <label>Province</label>
                <input value={form.province} onChange={updateField('province')} required />
              </div>
            </div>

            <div className="form-group">
              <label>ZIP Code</label>
              <input value={form.zip} onChange={updateField('zip')} required />
            </div>

            <div className="form-group">
              <label>Delivery Notes</label>
              <textarea
                rows="3"
                value={form.notes}
                onChange={updateField('notes')}
                placeholder="Optional instructions for delivery"
              />
            </div>

            <hr className="divider" />

            <div className="form-section-title">Payment Method</div>
            <div className="payment-options">
              {['Cash on Delivery', 'Bank Transfer'].map((method) => (
                <button
                  type="button"
                  key={method}
                  className={`payment-opt ${
                    paymentMethod === method ? 'selected' : ''
                  }`}
                  onClick={() => setPaymentMethod(method)}
                >
                  <div className="radio">
                    {paymentMethod === method ? <div className="radio-dot" /> : null}
                  </div>
                  <div>
                    <strong>{method}</strong>
                    <span>
                      {method === 'Cash on Delivery'
                        ? 'Pay when your order arrives.'
                        : 'Transfer to the store account before dispatch.'}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {error ? <p className="form-error">{error}</p> : null}

            <button
              type="submit"
              className="place-order-btn"
              disabled={submitting || items.length === 0}
            >
              {submitting ? 'Placing Order...' : 'Place Order'}
            </button>
          </form>

          <aside className="cart-summary">
            <h3>Order Summary</h3>
            <div className="checkout-mini-items">
              {items.map((item) => (
                <div key={item.cartItemId} className="checkout-mini-item">
                  <div className="checkout-mini-image">
                    <img src={item.imageUrl} alt={item.name} />
                  </div>
                  <div className="checkout-mini-copy">
                    <div className="bold">
                      {item.name} x {item.quantity}
                    </div>
                    <div className="text-muted">
                      {item.size} Box • {item.flavor}
                    </div>
                  </div>
                  <div className="bold">PHP {item.price * item.quantity}</div>
                </div>
              ))}
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>PHP {subtotal}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>PHP {shippingFee}</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>PHP {total}</span>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
};

export default Checkout;
