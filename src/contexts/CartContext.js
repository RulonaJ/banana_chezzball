import React, { createContext, useContext, useEffect, useReducer } from 'react';

const CartContext = createContext();

const normalizeSavedItem = (item) => ({
  ...item,
  imageUrl: item.imageUrl || item.image || '',
  price: Number(item.price || item.basePrice || 0),
  quantity: Number(item.quantity || 1),
  pieces: Number(item.pieces || 0),
});

const getInitialState = () => {
  try {
    const savedItems = localStorage.getItem('cart');
    const parsedItems = savedItems ? JSON.parse(savedItems) : [];
    return { items: parsedItems.map(normalizeSavedItem) };
  } catch (error) {
    return { items: [] };
  }
};

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find(
        (item) =>
          item.id === action.payload.id &&
          item.size === action.payload.size &&
          item.flavor === action.payload.flavor
      );

      if (existing) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === action.payload.id &&
            item.size === action.payload.size &&
            item.flavor === action.payload.flavor
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item
          ),
        };
      }

      return { ...state, items: [...state.items, action.payload] };
    }
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map((item) =>
          item.cartItemId === action.payload.cartItemId
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      };
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter((item) => item.cartItemId !== action.payload),
      };
    case 'CLEAR_CART':
      return { ...state, items: [] };
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, undefined, getInitialState);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state.items));
  }, [state.items]);

  const addToCart = (product, quantity, size, flavor) => {
    const cartItem = {
      ...product,
      imageUrl: product.imageUrl || product.image || '',
      cartItemId: `${product.id}-${size}-${flavor}-${Date.now()}`,
      quantity,
      size,
      flavor,
    };

    dispatch({ type: 'ADD_ITEM', payload: cartItem });
  };

  const updateQuantity = (cartItemId, quantity) => {
    if (quantity <= 0) {
      dispatch({ type: 'REMOVE_ITEM', payload: cartItemId });
      return;
    }

    dispatch({ type: 'UPDATE_QUANTITY', payload: { cartItemId, quantity } });
  };

  const removeItem = (cartItemId) => {
    dispatch({ type: 'REMOVE_ITEM', payload: cartItemId });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const subtotal = state.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
