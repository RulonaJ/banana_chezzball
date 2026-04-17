import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useProducts } from '../contexts/ProductContext';
import { useCart } from '../contexts/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, getProduct, loading } = useProducts();
  const { addToCart } = useCart();
  const selectedProduct = getProduct(id);
  const [selectedFlavor, setSelectedFlavor] = useState(selectedProduct?.flavor || '');
  const [selectedSize, setSelectedSize] = useState(selectedProduct?.size || 'Small');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (selectedProduct) {
      setSelectedFlavor(selectedProduct.flavor);
      setSelectedSize(selectedProduct.size);
      setQuantity(1);
    }
  }, [selectedProduct]);

  const flavorOptions = useMemo(
    () => Array.from(new Set(products.map((product) => product.flavor))),
    [products]
  );

  const sizeOptions = ['Small', 'Medium', 'Large'];

  const currentProduct =
    products.find(
      (product) =>
        product.flavor === selectedFlavor && product.size === selectedSize
    ) || selectedProduct;

  if (loading) {
    return <div className="detail-page">Loading product...</div>;
  }

  if (!currentProduct) {
    return <div className="detail-page">Product not found.</div>;
  }

  const handleSelectVariant = (flavor, size) => {
    const nextProduct = products.find(
      (product) => product.flavor === flavor && product.size === size
    );

    if (nextProduct) {
      setSelectedFlavor(flavor);
      setSelectedSize(size);
      navigate(`/product/${nextProduct.id}`);
    }
  };

  const handleAddToCart = () => {
    addToCart(currentProduct, quantity, currentProduct.size, currentProduct.flavor);
  };

  return (
    <>
      <div className="page-label sour">Product Details Page</div>

      <section className="detail-page">
        <div className="breadcrumb">
          <Link to="/">Home</Link> / <Link to="/products">Store</Link> /{' '}
          {currentProduct.name}
        </div>

        <div className="detail-grid">
          <div>
            <div className={`detail-img-main product-theme-${currentProduct.theme}`}>
              <img src={currentProduct.imageUrl} alt={currentProduct.name} />
            </div>

            <div className="detail-thumbnails">
              {flavorOptions.map((flavor) => {
                const flavorProduct = products.find(
                  (product) =>
                    product.flavor === flavor && product.size === currentProduct.size
                );

                if (!flavorProduct) {
                  return null;
                }

                return (
                  <button
                    type="button"
                    key={flavor}
                    className={`thumb ${
                      currentProduct.flavor === flavor ? 'active' : ''
                    } product-theme-${flavorProduct.theme}`}
                    onClick={() => handleSelectVariant(flavor, currentProduct.size)}
                  >
                    <img src={flavorProduct.imageUrl} alt={flavorProduct.flavor} />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="detail-info">
            <div className={`detail-flavor-pill theme-${currentProduct.theme}`}>
              {currentProduct.flavor}
            </div>
            <h1>{currentProduct.name}</h1>
            <div className="detail-price">
              PHP {currentProduct.price}{' '}
              <span>/ {currentProduct.size.toLowerCase()} box</span>
            </div>

            <div className="stock-tag">
              <span className="stock-dot"></span> In Stock - {currentProduct.stock} boxes available
            </div>

            <p className="detail-desc">{currentProduct.description}</p>

            <div className="flavor-selector">
              <h4>Choose Flavor:</h4>
              <div className="flavor-pills">
                {flavorOptions.map((flavor) => (
                  <button
                    type="button"
                    key={flavor}
                    className={`flavor-pill ${
                      selectedFlavor === flavor ? 'selected' : ''
                    }`}
                    onClick={() => handleSelectVariant(flavor, selectedSize)}
                  >
                    {flavor}
                  </button>
                ))}
              </div>
            </div>

            <div className="flavor-selector">
              <h4>Box Size:</h4>
              <div className="flavor-pills">
                {sizeOptions.map((size) => {
                  const sizeProduct = products.find(
                    (product) => product.flavor === selectedFlavor && product.size === size
                  );

                  return (
                    <button
                      type="button"
                      key={size}
                      className={`flavor-pill ${
                        selectedSize === size ? 'selected' : ''
                      }`}
                      onClick={() => handleSelectVariant(selectedFlavor, size)}
                    >
                      {size} ({sizeProduct ? `PHP ${sizeProduct.price}` : 'N/A'})
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="qty-selector">
              <h4>Quantity:</h4>
              <div className="qty-control">
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                >
                  -
                </button>
                <span className="qty-num">{quantity}</span>
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => setQuantity((value) => value + 1)}
                >
                  +
                </button>
              </div>
              <span className="text-muted">box(es)</span>
            </div>

            <button type="button" className="add-cart-btn" onClick={handleAddToCart}>
              Add to Cart
            </button>
            <button
              type="button"
              className="buy-now-btn"
              onClick={() => {
                handleAddToCart();
                navigate('/cart');
              }}
            >
              Buy Now
            </button>

            <div className="detail-meta-card">
              <div>
                <div className="text-muted">Box Size</div>
                <div className="bold">
                  {currentProduct.size} - {currentProduct.pieces} pcs
                </div>
              </div>
              <div>
                <div className="text-muted">Flavor</div>
                <div className="bold">{currentProduct.flavor}</div>
              </div>
              <div>
                <div className="text-muted">Availability</div>
                <div className="bold">{currentProduct.available ? 'Available' : 'Unavailable'}</div>
              </div>
              <div>
                <div className="text-muted">SKU</div>
                <div className="bold">{currentProduct.sku}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProductDetail;
