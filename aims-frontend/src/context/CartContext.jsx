import { createContext, useContext, useState, useEffect } from 'react';

// Create Cart Context
const CartContext = createContext();

// Custom hook to use Cart Context
// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

// Cart Provider Component
export const CartProvider = ({ children }) => {
  // Initialize cart from localStorage or empty array
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem('aims_cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error('Error loading cart from localStorage:', error);
      return [];
    }
  });

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('aims_cart', JSON.stringify(cartItems));
    } catch (error) {
      console.error('Error saving cart to localStorage:', error);
    }
  }, [cartItems]);

  // Add item to cart
  const addToCart = (product, quantityToAdd = 1) => {
  setCartItems(prevItems => {
    const existingItem = prevItems.find(item => item.mediaId === product.id);

    if (existingItem) {
      // ✅ Add only the specified quantity (default 1)
      return prevItems.map(item =>
        item.mediaId === product.id
          ? { ...item, quantity: item.quantity + quantityToAdd }
          : item
      );
    } else {
      // ✅ New item with specified quantity
      return [
        ...prevItems,
        {
          mediaId: product.id,
          title: product.title,
          price: product.price,
          imageUrl: product.imageUrl,
          category: product.category,
          quantity: quantityToAdd
        }
      ];
    }
  });
};


  // Remove item from cart
  const removeFromCart = (mediaId) => {
    setCartItems((prevItems) => 
      prevItems.filter((item) => item.mediaId !== mediaId)
    );
  };

  // Update item quantity
  const updateQuantity = (mediaId, amount) => {
    setCartItems((prevItems) => {
      return prevItems
        .map((item) => {
          if (item.mediaId === mediaId) {
            const newQuantity = item.quantity + amount;
            // Remove item if quantity becomes 0 or negative
            if (newQuantity <= 0) {
              return null;
            }
            return { ...item, quantity: newQuantity };
          }
          return item;
        })
        .filter((item) => item !== null); // Remove null items
    });
  };

  // Clear all items from cart
  const clearCart = () => {
    setCartItems([]);
  };

  // Calculate total quantity of items in cart
  const getTotalQuantity = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  // Calculate subtotal (total price before tax and shipping)
  const getSubtotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  // Check if cart is empty
  const isCartEmpty = () => {
    return cartItems.length === 0;
  };

  // Get item quantity by mediaId
  const getItemQuantity = (mediaId) => {
    const item = cartItems.find((item) => item.mediaId === mediaId);
    return item ? item.quantity : 0;
  };

  // Context value
  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalQuantity,
    getSubtotal,
    isCartEmpty,
    getItemQuantity
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
