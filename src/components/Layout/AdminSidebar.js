import React from 'react';
import { Link } from 'react-router-dom';

const links = [
  { key: 'dashboard', to: '/admin', label: 'Dashboard' },
  { key: 'products', to: '/admin/products', label: 'Products' },
  { key: 'orders', to: '/admin/orders', label: 'Orders' },
];

const AdminSidebar = ({ active }) => (
  <aside className="admin-sidebar">
    <div className="sidebar-logo">
      ChezzBall
      <small>Admin Panel</small>
    </div>

    <div className="sidebar-section">Overview</div>
    {links.map((link) => (
      <Link
        key={link.key}
        to={link.to}
        className={`sidebar-item ${active === link.key ? 'active' : ''}`}
      >
        {link.label}
      </Link>
    ))}
  </aside>
);

export default AdminSidebar;
