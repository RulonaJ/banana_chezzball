import React, { useMemo, useState } from 'react';
import { Navigate } from 'react-router-dom';
import AdminSidebar from '../../components/Layout/AdminSidebar';
import { useAuth } from '../../contexts/AuthContext';
import { useProducts } from '../../contexts/ProductContext';

const emptyForm = {
  id: '',
  name: '',
  flavor: 'Cheese',
  size: 'Small',
  pieces: 10,
  price: 59,
  stock: 20,
  description: '',
  available: true,
};

const AdminProducts = () => {
  const { isAdmin } = useAuth();
  const { products, upsertProduct, removeProduct, toggleAvailability } = useProducts();
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const sortedProducts = useMemo(
    () =>
      [...products].sort((a, b) =>
        `${a.flavor}-${a.size}`.localeCompare(`${b.flavor}-${b.size}`)
      ),
    [products]
  );

  if (!isAdmin) {
    return <Navigate to="/login" replace />;
  }

  const updateField = (field) => (event) => {
    const value =
      field === 'available'
        ? event.target.checked
        : ['pieces', 'price', 'stock'].includes(field)
          ? Number(event.target.value)
          : event.target.value;

    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleEdit = (product) => {
    setForm(product);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    await upsertProduct(form);
    setForm(emptyForm);
    setSaving(false);
  };

  return (
    <>
      <div className="page-label admin">Admin Product Management</div>

      <div className="admin-layout">
        <AdminSidebar active="products" />

        <section className="admin-content">
          <div className="admin-topbar">
            <h2>Product Management</h2>
          </div>

          <form className="product-form-card" onSubmit={handleSubmit}>
            <div className="table-header">
              <h3>{form.id ? 'Edit Product' : 'Add Product'}</h3>
            </div>

            <div className="admin-form-grid">
              <div className="form-group">
                <label>Product Name</label>
                <input value={form.name} onChange={updateField('name')} required />
              </div>

              <div className="form-group">
                <label>Flavor</label>
                <select value={form.flavor} onChange={updateField('flavor')}>
                  <option value="Cheese">Cheese</option>
                  <option value="Choco">Choco</option>
                  <option value="Sour Cream">Sour Cream</option>
                  <option value="Chili BBQ">Chili BBQ</option>
                </select>
              </div>

              <div className="form-group">
                <label>Size</label>
                <select value={form.size} onChange={updateField('size')}>
                  <option value="Small">Small</option>
                  <option value="Medium">Medium</option>
                  <option value="Large">Large</option>
                </select>
              </div>

              <div className="form-group">
                <label>Pieces</label>
                <input type="number" value={form.pieces} onChange={updateField('pieces')} />
              </div>

              <div className="form-group">
                <label>Price</label>
                <input type="number" value={form.price} onChange={updateField('price')} />
              </div>

              <div className="form-group">
                <label>Stock</label>
                <input type="number" value={form.stock} onChange={updateField('stock')} />
              </div>
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                rows="3"
                value={form.description}
                onChange={updateField('description')}
                required
              />
            </div>

            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={form.available}
                onChange={updateField('available')}
              />
              Available for sale
            </label>

            <div className="admin-action-row">
              <button type="submit" className="btn-primary" disabled={saving}>
                {saving ? 'Saving...' : form.id ? 'Save Changes' : 'Create Product'}
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={() => setForm(emptyForm)}
              >
                Reset
              </button>
            </div>
          </form>

          <div className="admin-table-card">
            <div className="table-header">
              <h3>All Products</h3>
            </div>

            <table className="admin-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Flavor</th>
                  <th>Size</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sortedProducts.map((product) => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td>{product.flavor}</td>
                    <td>{product.size}</td>
                    <td>PHP {product.price}</td>
                    <td>{product.stock}</td>
                    <td>
                      <button
                        type="button"
                        className={`status-badge ${product.available ? 'badge-paid' : 'badge-low'}`}
                        onClick={() => toggleAvailability(product.id)}
                      >
                        {product.available ? 'Available' : 'Hidden'}
                      </button>
                    </td>
                    <td className="action-btns">
                      <button
                        type="button"
                        className="act-btn act-edit"
                        onClick={() => handleEdit(product)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="act-btn act-del"
                        onClick={() => removeProduct(product.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
};

export default AdminProducts;
