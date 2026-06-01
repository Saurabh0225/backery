import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const stored = localStorage.getItem('bakery_cart');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error('Error reading localStorage cart:', e);
      return [];
    }
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('bakery_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, qty = 1) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prevItems, { 
        id: product.id, 
        name: product.name, 
        price: product.price, 
        quantity: qty, 
        image: product.image 
      }];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, qty) => {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, quantity: qty } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);
  
  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  // Check if order is eligible for delivery (total > 2000 OR includes bulk/custom cakes)
  const isEligibleForDelivery = () => {
    if (cartTotal > 2000) return true;
    
    // Check if any items are bulk/custom cakes
    return cartItems.some(item => 
      item.name.toLowerCase().includes('wedding') ||
      item.name.toLowerCase().includes('custom') ||
      item.name.toLowerCase().includes('bulk') ||
      item.id === 'cake-4' // Wedding Cake
    );
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
        isEligibleForDelivery
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
