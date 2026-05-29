import React, { createContext, useState, useContext, useEffect } from 'react';
import { toast } from 'react-hot-toast';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Helper function to get full image URL
  const getFullImageUrl = (imagePath) => {
    if (!imagePath) return null;
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
      return imagePath;
    }
    if (imagePath.startsWith('/uploads')) {
      return `http://localhost:8080${imagePath}`;
    }
    return `http://localhost:8080/uploads/${imagePath}`;
  };

  // Load cart from localStorage on initial load
  useEffect(() => {
    loadCartFromStorage();
    
    // Listen for cart update events
    const handleCartUpdate = () => {
      loadCartFromStorage();
    };
    
    window.addEventListener('cartUpdated', handleCartUpdate);
    return () => window.removeEventListener('cartUpdated', handleCartUpdate);
  }, []);

  const loadCartFromStorage = () => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        // Ensure all images have full URLs
        const fixedCart = parsedCart.map(item => ({
          ...item,
          image: getFullImageUrl(item.image)
        }));
        setCartItems(fixedCart);
      } catch (error) {
        console.error('Error parsing cart:', error);
        setCartItems([]);
      }
    } else {
      setCartItems([]);
    }
    setLoading(false);
  };

  const saveCartToStorage = (items) => {
    localStorage.setItem('cart', JSON.stringify(items));
    // Dispatch event to notify other components
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const addToCart = (product, quantity = 1, selectedColor = null, selectedSize = null) => {
    // Get the first image URL properly formatted
    let imageUrl = null;
    if (product.images && product.images.length > 0) {
      imageUrl = getFullImageUrl(product.images[0]);
    } else if (product.image) {
      imageUrl = getFullImageUrl(product.image);
    }
    
    console.log('Adding to cart:', {
      name: product.name,
      imageUrl: imageUrl,
      quantity: quantity
    });
    
    setCartItems(prevItems => {
      const existingItemIndex = prevItems.findIndex(
        item => item.id === product.id && 
                item.selectedColor === selectedColor && 
                item.selectedSize === selectedSize
      );

      let newItems;
      if (existingItemIndex > -1) {
        // Update existing item
        newItems = [...prevItems];
        newItems[existingItemIndex].quantity += quantity;
      } else {
        // Add new item
        const newItem = {
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: quantity,
          image: imageUrl,
          selectedColor: selectedColor,
          selectedSize: selectedSize,
          originalPrice: product.originalPrice,
          discount: product.discount
        };
        newItems = [...prevItems, newItem];
      }
      
      saveCartToStorage(newItems);
      toast.success(`${product.name} added to cart!`);
      return newItems;
    });
  };

  const removeFromCart = (productId, color = null, size = null) => {
    setCartItems(prevItems => {
      const newItems = prevItems.filter(item => 
        !(item.id === productId && 
          item.selectedColor === color && 
          item.selectedSize === size)
      );
      saveCartToStorage(newItems);
      toast.success('Item removed from cart');
      return newItems;
    });
  };

  const updateQuantity = (productId, newQuantity, color = null, size = null) => {
    if (newQuantity < 1) return;
    
    setCartItems(prevItems => {
      const newItems = prevItems.map(item => {
        if (item.id === productId && 
            item.selectedColor === color && 
            item.selectedSize === size) {
          return { ...item, quantity: newQuantity };
        }
        return item;
      });
      saveCartToStorage(newItems);
      return newItems;
    });
  };

  const clearCart = () => {
    setCartItems([]);
    saveCartToStorage([]);
    toast.success('Cart cleared');
  };

  const getCartCount = () => {
    return cartItems.reduce((total, item) => total + (item.quantity || 1), 0);
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + ((item.price || 0) * (item.quantity || 1)), 0);
  };

  const value = {
    cartItems,
    loading,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartCount,
    getCartTotal
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};