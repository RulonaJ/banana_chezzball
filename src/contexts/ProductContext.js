import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  deleteProduct,
  fetchCategories,
  fetchProducts,
  saveProduct,
  toggleProductAvailability,
} from '../services/api';

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadProducts = async () => {
    setLoading(true);
    const [productList, categoryList] = await Promise.all([
      fetchProducts(),
      fetchCategories(),
    ]);
    setProducts(productList);
    setCategories(categoryList);
    setLoading(false);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const getProduct = (id) => products.find((product) => product.id === id);

  const upsertProduct = async (product) => {
    const savedProduct = await saveProduct(product);
    await loadProducts();
    return savedProduct;
  };

  const removeProduct = async (productId) => {
    await deleteProduct(productId);
    await loadProducts();
  };

  const toggleAvailability = async (productId) => {
    await toggleProductAvailability(productId);
    await loadProducts();
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        categories,
        loading,
        getProduct,
        refreshProducts: loadProducts,
        upsertProduct,
        removeProduct,
        toggleAvailability,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => useContext(ProductContext);
