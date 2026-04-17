import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="footer">
    <div className="footer-grid">
      <div className="footer-brand">
        <div className="logo">Banana ChezzBall</div>
        <p>
          Homemade banana cheese balls with playful flavors, ready for sharing,
          gifting, and everyday cravings.
        </p>
      </div>

      <div className="footer-col">
        <h4>Shop</h4>
        <Link to="/products">All Products</Link>
        <Link to="/products">Cheese Flavor</Link>
        <Link to="/products">Choco Flavor</Link>
        <Link to="/products">Chili BBQ</Link>
      </div>

      <div className="footer-col">
        <h4>Explore</h4>
        <Link to="/">Home</Link>
        <Link to="/products">Bundles</Link>
        <Link to="/cart">Cart</Link>
      </div>

      <div className="footer-col">
        <h4>Support</h4>
        <Link to="/login">Account</Link>
        <Link to="/register">Register</Link>
        <Link to="/checkout">Checkout</Link>
      </div>
    </div>

    <div className="footer-bottom">
      <span>Copyright 2026 Banana ChezzBall. All rights reserved.</span>
      <span>Freshly baked for every bite.</span>
    </div>
  </footer>
);

export default Footer;
