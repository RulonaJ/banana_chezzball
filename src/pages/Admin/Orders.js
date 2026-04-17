import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Navigate } from 'react-router-dom';
import AdminSidebar from '../../components/Layout/AdminSidebar';
import { useAuth } from '../../contexts/AuthContext';
import { fetchOrders, updateOrderStatus } from '../../services/api';

const statusOptions = ['Pending', 'Paid', 'Shipped', 'Completed'];

const AdminOrders = () => {
  const { isAdmin } = useAuth();
  const [orders, setOrders] = useState([]);
  const [selectedOrderId, setSelectedOrderId] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Statuses');
  const [search, setSearch] = useState('');

  const loadOrders = useCallback(async () => {
    const orderList = await fetchOrders();
    setOrders(orderList);
    setSelectedOrderId((current) => current || orderList[0]?.id || '');
  }, []);

  useEffect(() => {
    if (isAdmin) {
      loadOrders();
    }
  }, [isAdmin, loadOrders]);

  const filteredOrders = useMemo(
    () =>
      orders.filter(
        (order) =>
          (statusFilter === 'All Statuses' || order.status === statusFilter) &&
          `${order.id} ${order.customerName}`.toLowerCase().includes(search.toLowerCase())
      ),
    [orders, search, statusFilter]
  );

  const selectedOrder =
    orders.find((order) => order.id === selectedOrderId) || filteredOrders[0];

  if (!isAdmin) {
    return <Navigate to="/login" replace />;
  }

  const handleStatusChange = async (orderId, status) => {
    await updateOrderStatus(orderId, status);
    await loadOrders();
  };

  return (
    <>
      <div className="page-label admin">Admin Order Management</div>

      <div className="admin-layout">
        <AdminSidebar active="orders" />

        <section className="admin-content">
          <div className="admin-topbar">
            <h2>Order Management</h2>
            <div className="filter-group">
              <select
                className="filter-select"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
              >
                <option value="All Statuses">All Statuses</option>
                {statusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>

              <div className="search-bar search-bar-compact">
                <input
                  type="text"
                  placeholder="Search order or customer"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="admin-table-card">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order #</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Payment</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr
                    key={order.id}
                    className={selectedOrder?.id === order.id ? 'row-selected' : ''}
                    onClick={() => setSelectedOrderId(order.id)}
                  >
                    <td>{order.id}</td>
                    <td>{order.customerName}</td>
                    <td>{order.itemCount} items</td>
                    <td>PHP {order.total}</td>
                    <td>{order.paymentMethod}</td>
                    <td>
                      <select
                        className="filter-select table-select"
                        value={order.status}
                        onChange={(event) =>
                          handleStatusChange(order.id, event.target.value)
                        }
                      >
                        {statusOptions.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>{new Date(order.date).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {selectedOrder ? (
            <div className="admin-table-card">
              <div className="table-header">
                <h3>Order Details</h3>
              </div>

              <div className="order-detail-grid">
                <div>
                  <div className="detail-label">Customer Info</div>
                  <div className="confirm-row">
                    <span>Name</span>
                    <span>{selectedOrder.customerName}</span>
                  </div>
                  <div className="confirm-row">
                    <span>Email</span>
                    <span>{selectedOrder.customerEmail}</span>
                  </div>
                  <div className="confirm-row">
                    <span>Phone</span>
                    <span>{selectedOrder.shippingAddress.phone}</span>
                  </div>
                  <div className="confirm-row">
                    <span>Address</span>
                    <span>
                      {selectedOrder.shippingAddress.address},{' '}
                      {selectedOrder.shippingAddress.city},{' '}
                      {selectedOrder.shippingAddress.province}
                    </span>
                  </div>
                </div>

                <div>
                  <div className="detail-label">Order Items</div>
                  {selectedOrder.items.map((item) => (
                    <div key={`${item.productId}-${item.size}`} className="confirm-row">
                      <span>
                        {item.name} x {item.quantity} ({item.size})
                      </span>
                      <span>PHP {item.price * item.quantity}</span>
                    </div>
                  ))}
                  <div className="confirm-row">
                    <span>Shipping</span>
                    <span>PHP {selectedOrder.shippingFee}</span>
                  </div>
                  <div className="confirm-row confirm-total">
                    <span>Total</span>
                    <span>PHP {selectedOrder.total}</span>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </section>
      </div>
    </>
  );
};

export default AdminOrders;
