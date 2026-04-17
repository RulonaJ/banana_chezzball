import React, { useEffect, useMemo, useState } from 'react';
import { Navigate } from 'react-router-dom';
import AdminSidebar from '../../components/Layout/AdminSidebar';
import { useAuth } from '../../contexts/AuthContext';
import { fetchRecentOrders, fetchStats } from '../../services/api';

const AdminDashboard = () => {
  const { isAdmin, user } = useAuth();
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (isAdmin) {
      fetchStats().then(setStats);
      fetchRecentOrders().then(setOrders);
    }
  }, [isAdmin]);

  const chartEntries = useMemo(
    () => Object.entries(stats?.flavorTotals || {}),
    [stats]
  );

  if (!isAdmin) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <div className="page-label admin">Admin Dashboard</div>

      <div className="admin-layout">
        <AdminSidebar active="dashboard" />

        <section className="admin-content">
          <div className="admin-topbar">
            <h2>Dashboard Overview</h2>
            <div className="admin-user">
              <div className="avatar">{user?.firstName?.slice(0, 1) || 'A'}</div>
              {user?.name}
            </div>
          </div>

          <div className="stats-grid">
            <div className="stat-card s1">
              <div className="stat-label">Total Sales</div>
              <div className="stat-num">PHP {stats?.totalSales || 0}</div>
            </div>
            <div className="stat-card s2">
              <div className="stat-label">Total Orders</div>
              <div className="stat-num">{stats?.totalOrders || 0}</div>
            </div>
            <div className="stat-card s3">
              <div className="stat-label">Customers</div>
              <div className="stat-num">{stats?.totalCustomers || 0}</div>
            </div>
            <div className="stat-card s4">
              <div className="stat-label">Active Products</div>
              <div className="stat-num">{stats?.activeProducts || 0}</div>
            </div>
          </div>

          {stats?.lowStockProducts?.length ? (
            <div className="alert-box">
              <div>
                <p>Low stock alert</p>
                <span>
                  {stats.lowStockProducts
                    .map((product) => `${product.flavor} ${product.size} (${product.stock})`)
                    .join(' • ')}
                </span>
              </div>
            </div>
          ) : null}

          <div className="admin-table-card">
            <div className="table-header">
              <h3>Recent Orders</h3>
            </div>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order #</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.customerName}</td>
                    <td>{order.itemCount} items</td>
                    <td>PHP {order.total}</td>
                    <td>
                      <span className={`status-badge badge-${order.status.toLowerCase()}`}>
                        {order.status}
                      </span>
                    </td>
                    <td>{new Date(order.date).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="admin-table-card">
            <div className="table-header">
              <h3>Sales by Flavor</h3>
            </div>
            <div className="chart-placeholder">
              <div className="chart-bars">
                {chartEntries.map(([flavor, value]) => (
                  <div key={flavor} className="chart-column">
                    <div
                      className={`bar theme-${flavor.toLowerCase().replace(/\s+/g, '-')}`}
                      style={{ height: `${Math.max(36, value / 4)}px` }}
                    />
                    <span>{flavor}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default AdminDashboard;
