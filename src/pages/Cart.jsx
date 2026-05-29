import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const [imageErrors, setImageErrors] = useState({});
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      return;
    }
    navigate('/checkout');
  };

  // Function to get the first/main image URL
  const getMainImageUrl = (item) => {
    // If item has images array, get the first one
    if (item.images && item.images.length > 0) {
      const imagePath = item.images[0];
      if (!imagePath) return 'https://via.placeholder.com/100?text=No+Image';
      if (imagePath.startsWith('http')) return imagePath;
      if (imagePath.startsWith('/uploads')) return `http://localhost:8080${imagePath}`;
      return `http://localhost:8080/uploads/${imagePath}`;
    }
    
    // If item has a single image property
    if (item.image) {
      const imagePath = item.image;
      if (imagePath.startsWith('http')) return imagePath;
      if (imagePath.startsWith('/uploads')) return `http://localhost:8080${imagePath}`;
      return `http://localhost:8080/uploads/${imagePath}`;
    }
    
    // Fallback placeholder
    return 'https://via.placeholder.com/100?text=No+Image';
  };

  const handleImageError = (itemId) => {
    setImageErrors(prev => ({ ...prev, [itemId]: true }));
  };

  // Debug: Log cart items to see what images are stored
  useEffect(() => {
    console.log('Cart items:', cartItems);
    cartItems.forEach(item => {
      console.log('Item:', item.name);
      console.log('  - Item.image:', item.image);
      console.log('  - Item.images:', item.images);
      console.log('  - Main image URL:', getMainImageUrl(item));
    });
  }, [cartItems]);

  const subtotal = getCartTotal();
  const shipping = subtotal > 50 ? 0 : 10;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <div className="flex-grow flex items-center justify-center py-12">
          <div className="text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingBag size={48} className="text-gray-400" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
            <p className="text-gray-500 mb-6">Looks like you haven't added any items to your cart yet.</p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-red-600 transition-colors"
            >
              Continue Shopping
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-8">Shopping Cart ({cartItems.length} items)</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="hidden md:grid grid-cols-12 bg-gray-50 px-6 py-4 text-sm font-semibold text-gray-700 border-b">
                  <div className="col-span-5">Product</div>
                  <div className="col-span-2 text-center">Price</div>
                  <div className="col-span-3 text-center">Quantity</div>
                  <div className="col-span-2 text-center">Total</div>
                </div>
                
                {cartItems.map((item) => {
                  // Get the first/main image
                  const imageUrl = getMainImageUrl(item);
                  const hasError = imageErrors[item.id];
                  
                  return (
                    <div key={item.id} className="px-6 py-4 border-b hover:bg-gray-50 transition-colors">
                      <div className="flex flex-col md:flex-row md:items-center">
                        <div className="flex items-center md:w-5/12 mb-4 md:mb-0">
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-gray-400 hover:text-red-500 mr-4 transition-colors"
                          >
                            <Trash2 size={18} />
                          </button>
                          <div className="w-20 h-20 rounded-lg overflow-hidden mr-4 bg-gray-100 flex-shrink-0">
                            {!hasError ? (
                              <img
                                src={imageUrl}
                                alt={item.name}
                                className="w-full h-full object-cover"
                                onError={() => handleImageError(item.id)}
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-400">
                                <ShoppingBag size={24} />
                              </div>
                            )}
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-800">{item.name}</h3>
                            {item.selectedColor && (
                              <p className="text-xs text-gray-500 mt-1">
                                Color: {item.selectedColor}
                              </p>
                            )}
                            {item.selectedSize && (
                              <p className="text-xs text-gray-500 mt-1">Size: {item.selectedSize}</p>
                            )}
                          </div>
                        </div>
                        
                        <div className="md:w-2/12 mb-4 md:mb-0">
                          <div className="md:text-center">
                            <span className="font-semibold text-gray-800">${item.price?.toFixed(2) || item.price}</span>
                          </div>
                        </div>
                        
                        <div className="md:w-3/12 mb-4 md:mb-0">
                          <div className="flex items-center justify-start md:justify-center">
                            <button
                              onClick={() => updateQuantity(item.id, (item.quantity || 1) - 1)}
                              className="w-8 h-8 flex items-center justify-center border rounded-l hover:bg-gray-100 transition-colors"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="w-12 h-8 flex items-center justify-center border-t border-b">
                              {item.quantity || 1}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, (item.quantity || 1) + 1)}
                              className="w-8 h-8 flex items-center justify-center border rounded-r hover:bg-gray-100 transition-colors"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                        </div>
                        
                        <div className="md:w-2/12">
                          <div className="md:text-center font-semibold text-gray-800">
                            ${((item.price || 0) * (item.quantity || 1)).toFixed(2)}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              
              <div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                <Link
                  to="/products"
                  className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  ← Continue Shopping
                </Link>
                <button
                  onClick={clearCart}
                  className="px-6 py-3 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                >
                  Clear Cart
                </button>
              </div>
            </div>
            
            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
                <h2 className="text-xl font-bold mb-4 pb-4 border-b">Order Summary</h2>
                
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-semibold">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Shipping</span>
                    <span className={shipping === 0 ? 'text-green-600 font-semibold' : ''}>
                      {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tax (10%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between pt-3 border-t font-bold text-lg">
                    <span>Total</span>
                    <span className="text-primary">${total.toFixed(2)}</span>
                  </div>
                </div>
                
                <button
                  onClick={handleCheckout}
                  className="w-full bg-primary hover:bg-red-600 text-white py-3 rounded-lg font-semibold transition-colors"
                >
                  Proceed to Checkout
                </button>
                
                <div className="mt-6 pt-4 border-t">
                  <p className="text-xs text-gray-500 text-center">
                    We accept: Visa, Mastercard, PayPal, Cash on Delivery
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Cart;