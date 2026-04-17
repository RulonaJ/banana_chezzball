import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const OrderConfirmation = () => {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return (
      <section className="confirm-page">
        <h2>No recent order found.</h2>
        <Link to="/products" className="btn-primary">
          Back to Store
        </Link>
      </section>
    );
  }

  return (
    <>
      <div className="page-label cheese">Order Confirmation Page</div>

      <section className="confirm-page">
        <div className="confirm-icon">Order placed</div>
        <h2>Thank you for your order</h2>
        <p className="order-num">
          Order Number: <span>{order.id}</span>
        </p>
        <p className="section-sub">
          Your Banana ChezzBall order is in line for preparation.
        </p>

        <div className="confirm-card">
          <div className="confirm-card-title">Order Details</div>

          {order.items.map((item) => (
            <div className="confirm-row" key={`${item.productId}-${item.size}`}>
              <span>
                {item.name} x {item.quantity} ({item.size})
              </span>
              <span>PHP {item.price * item.quantity}</span>
            </div>
          ))}

          <div className="confirm-row">
            <span>Shipping Fee</span>
            <span>PHP {order.shippingFee}</span>
          </div>

          <div className="confirm-row confirm-total">
            <span>Total</span>
            <span>PHP {order.total}</span>
          </div>

          <div className="confirm-meta">
            <div className="confirm-row">
              <span>Payment Method</span>
              <span>{order.paymentMethod}</span>
            </div>
            <div className="confirm-row">
              <span>Delivery To</span>
              <span>
                {order.shippingAddress.city}, {order.shippingAddress.province}
              </span>
            </div>
            <div className="confirm-row">
              <span>Status</span>
              <span className="status-tag">{order.status}</span>
            </div>
          </div>
        </div>

        <div className="confirm-actions">
          <Link to="/products" className="btn-primary">
            Shop More
          </Link>
          <Link to="/" className="btn-outline">
            Back Home
          </Link>
        </div>
      </section>
    </>
  );
};

export default OrderConfirmation;
