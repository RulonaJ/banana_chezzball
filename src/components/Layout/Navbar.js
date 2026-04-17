import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';

const Navbar = () => {
  const { items } = useCart();
  const { user, logout } = useAuth();
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="nav">
      <Link to="/" className="logo">
        Banana <span>Chezz</span>Ball
      </Link>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/products">Store</NavLink>
        <NavLink to="/cart">Cart</NavLink>
      </div>

      <div className="nav-right">
        <Link to="/cart" className="cart-btn">
          Cart <span className="cart-badge">{itemCount}</span>
        </Link>

        {user ? (
          <>
            <span className="nav-greeting">Hi, {user.firstName || user.name}</span>
            {user.role === 'admin' ? <Link to="/admin">Admin</Link> : null}
            <button type="button" className="btn-outline btn-small" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="btn-outline btn-small">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
