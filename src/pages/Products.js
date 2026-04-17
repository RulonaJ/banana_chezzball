import React, { useEffect, useMemo, useState } from 'react';
import { useProducts } from '../contexts/ProductContext';
import ProductCard from '../components/UI/ProductCard';

const sizeFilters = ['All Sizes', 'Small', 'Medium', 'Large'];

const Products = () => {
  const { products, categories, loading } = useProducts();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSize, setSelectedSize] = useState('All Sizes');
  const [sort, setSort] = useState('featured');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    setCurrentPage(1);
  }, [search, selectedCategory, selectedSize, sort]);

  const filteredProducts = useMemo(() => {
    const visibleProducts = products.filter((product) => product.available);
    const nextProducts = visibleProducts.filter(
      (product) =>
        `${product.name} ${product.flavor} ${product.size}`
          .toLowerCase()
          .includes(search.toLowerCase()) &&
        (selectedCategory === 'All' || product.flavor === selectedCategory) &&
        (selectedSize === 'All Sizes' || product.size === selectedSize)
    );

    if (sort === 'price-asc') {
      return [...nextProducts].sort((a, b) => a.price - b.price);
    }

    if (sort === 'price-desc') {
      return [...nextProducts].sort((a, b) => b.price - a.price);
    }

    if (sort === 'stock-desc') {
      return [...nextProducts].sort((a, b) => b.stock - a.stock);
    }

    return [...nextProducts].sort((a, b) => Number(b.popular) - Number(a.popular));
  }, [products, search, selectedCategory, selectedSize, sort]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <>
      <div className="page-label choco">Product Listing Page</div>

      <section className="listing-page">
        <div className="listing-header">
          <h2>Our ChezzBalls</h2>
          <p>Fresh, homemade, and packed with flavor. Pick your favorite box size.</p>
        </div>

        <div className="listing-controls">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search flavors, sizes, or product names..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="filter-group">
            <select
              className="filter-select"
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category === 'All' ? 'All Flavors' : category}
                </option>
              ))}
            </select>

            <select
              className="filter-select"
              value={selectedSize}
              onChange={(event) => setSelectedSize(event.target.value)}
            >
              {sizeFilters.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>

            <select
              className="filter-select"
              value={sort}
              onChange={(event) => setSort(event.target.value)}
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="stock-desc">Stock Level</option>
            </select>
          </div>
        </div>

        <div className="category-pills">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              className={`pill ${
                selectedCategory === category
                  ? category === 'All'
                    ? 'active-all'
                    : `active-${products.find((product) => product.flavor === category)?.theme}`
                  : ''
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}

          {sizeFilters.slice(1).map((size) => (
            <button
              type="button"
              key={size}
              className={`pill ${selectedSize === size ? 'active-all' : ''}`}
              onClick={() => setSelectedSize(size)}
            >
              {size} Box
            </button>
          ))}
        </div>

        <div className="listing-grid">
          {loading ? <p>Loading products...</p> : null}
          {!loading && paginatedProducts.length === 0 ? (
            <div className="empty-state">
              <h3>No products matched your filters.</h3>
              <p>Try another flavor, box size, or search term.</p>
            </div>
          ) : null}

          {paginatedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length > itemsPerPage ? (
          <div className="pagination">
            <button
              type="button"
              className="page-btn"
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
            >
              {'<'}
            </button>

            {Array.from({ length: totalPages }, (_, index) => (
              <button
                type="button"
                key={index}
                className={`page-btn ${currentPage === index + 1 ? 'active' : ''}`}
                onClick={() => setCurrentPage(index + 1)}
              >
                {index + 1}
              </button>
            ))}

            <button
              type="button"
              className="page-btn"
              onClick={() =>
                setCurrentPage((page) => Math.min(totalPages, page + 1))
              }
            >
              {'>'}
            </button>
          </div>
        ) : null}
      </section>
    </>
  );
};

export default Products;
