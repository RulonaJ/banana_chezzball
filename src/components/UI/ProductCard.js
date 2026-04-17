import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, 1, product.size, product.flavor);
  };

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className={`product-img product-theme-${product.theme}`}>
        <img src={product.imageUrl} alt={product.name} />
      </Link>

      <div className="product-info">
        <div className="product-tag-row">
          <span className={`product-tag theme-${product.theme}`}>{product.flavor}</span>
          {!product.available ? <span className="product-tag muted">Unavailable</span> : null}
        </div>
        <h4>{product.name}</h4>
        <div className="sub">
          {product.size} Box • {product.pieces} pcs
        </div>
        <div className="price">PHP {product.price}</div>
        <div className="product-card-actions">
          <Link to={`/product/${product.id}`} className="btn-outline product-link">
            View Details
          </Link>
          <button
            type="button"
            className="add-btn"
            onClick={handleAddToCart}
            disabled={!product.available || product.stock <= 0}
          >
            {product.stock > 0 && product.available ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
