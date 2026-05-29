import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import PaymentForm from '../components/PaymentForm';
import { MapPin, Truck, Clock, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { orderAPI } from '../services/api';

const Checkout = () => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [shippingDetails, setShippingDetails] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'USA',
    phone: ''
  });
  
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Redirect if cart is empty (using useEffect instead of direct navigation)
  useEffect(() => {
    if (cartItems.length === 0 && !paymentSuccess) {
      navigate('/cart');
    }
  }, [cartItems.length, paymentSuccess, navigate]);

  const subtotal = getCartTotal();
  const shipping = subtotal > 50 ? 0 : 5.99;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  const handleShippingChange = (e) => {
    setShippingDetails({
      ...shippingDetails,
      [e.target.name]: e.target.value
    });
  };

  const handlePaymentSuccess = async (paymentDetails) => {
    // Guard clause to prevent undefined errors
    if (!paymentDetails || !paymentDetails.method) {
      toast.error('Invalid payment details');
      return;
    }

    if (isProcessing) return;
    setIsProcessing(true);

    try {
      // Validate shipping details
      if (!shippingDetails.fullName || !shippingDetails.email || !shippingDetails.address) {
        toast.error('Please fill in all shipping details');
        setIsProcessing(false);
        return;
      }
      
      // Prepare order data
      const orderData = {
        fullName: shippingDetails.fullName,
        email: shippingDetails.email,
        phone: shippingDetails.phone,
        address: shippingDetails.address,
        city: shippingDetails.city,
        state: shippingDetails.state,
        zipCode: shippingDetails.zipCode,
        country: shippingDetails.country,
        deliveryMethod: 'Standard',
        shippingCost: shipping,
        paymentMethod: paymentDetails.method === 'card' ? 'CREDIT_CARD' : 'PAYPAL',
        transactionId: paymentDetails.transactionId || 'TXN-' + Date.now(),
        items: cartItems.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
          selectedColor: item.selectedColor,
          selectedSize: item.selectedSize
        })),
        subtotal: subtotal,
        tax: tax,
        total: total
      };
      
      console.log('Sending order data:', orderData);
      
      // Send to backend
      const response = await orderAPI.createOrder(orderData);
      console.log('Order response:', response.data);
      
      const order = response.data;
      setOrderPlaced(order);
      setPaymentSuccess(true);
      clearCart();
      
      toast.success('Order placed successfully!');
      
      // Redirect to order tracking after delay
      setTimeout(() => {
        navigate(`/track/${order.orderNumber}`);
      }, 3000);
    } catch (error) {
      console.error('Order creation error:', error);
      console.error('Error response:', error.response?.data);
      
      if (error.response?.status === 403) {
        toast.error('Please login to place order');
        navigate('/login');
      } else if (error.response?.status === 400) {
        toast.error(error.response?.data?.message || 'Invalid order data');
      } else {
        toast.error('Failed to place order. Please try again.');
      }
      setIsProcessing(false);
    }
  };

  const handlePaymentError = (error) => {
    toast.error(error);
    setIsProcessing(false);
  };

  if (cartItems.length === 0 && !paymentSuccess) {
    return null; // Will redirect via useEffect
  }

  if (paymentSuccess && orderPlaced) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-md mx-auto">
          <CheckCircle className="w-20 h-20 text-green-600 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">Order Confirmed!</h2>
          <p className="text-gray-600 mb-2">Thank you for your purchase, {shippingDetails.fullName}!</p>
          <p className="text-gray-600 mb-6">Order #{orderPlaced.orderNumber} has been placed successfully.</p>
          
          <div className="bg-gray-50 rounded-lg p-6 mb-6 text-left">
            <h3 className="font-semibold mb-3">Order Summary</h3>
            <div className="space-y-2 text-sm">
              <p><strong>Payment Method:</strong> {orderPlaced.paymentMethod || 'Credit Card'}</p>
              <p><strong>Tracking Number:</strong> {orderPlaced.trackingNumber || 'Generating...'}</p>
              <p><strong>Total Amount:</strong> ${orderPlaced.total?.toFixed(2) || total.toFixed(2)}</p>
              <p><strong>Shipping to:</strong> {shippingDetails.address}, {shippingDetails.city}</p>
            </div>
          </div>
          
          <p className="text-sm text-gray-500">Redirecting to order tracking...</p>
          <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-pink-600 mt-4"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Shipping Information */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Shipping Information
            </h2>
            
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-semibold mb-1">Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  value={shippingDetails.fullName}
                  onChange={handleShippingChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold mb-1">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={shippingDetails.email}
                  onChange={handleShippingChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold mb-1">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={shippingDetails.phone}
                  onChange={handleShippingChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold mb-1">Address *</label>
                <input
                  type="text"
                  name="address"
                  value={shippingDetails.address}
                  onChange={handleShippingChange}
                  required
                  placeholder="Street address"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold mb-1">City *</label>
                  <input
                    type="text"
                    name="city"
                    value={shippingDetails.city}
                    onChange={handleShippingChange}
                    required
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold mb-1">State *</label>
                  <input
                    type="text"
                    name="state"
                    value={shippingDetails.state}
                    onChange={handleShippingChange}
                    required
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold mb-1">ZIP Code *</label>
                  <input
                    type="text"
                    name="zipCode"
                    value={shippingDetails.zipCode}
                    onChange={handleShippingChange}
                    required
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold mb-1">Country *</label>
                  <select
                    name="country"
                    value={shippingDetails.country}
                    onChange={handleShippingChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
                  >
                    <option>USA</option>
                    <option>Canada</option>
                    <option>UK</option>
                    <option>Australia</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
          
          {/* Delivery Options */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Truck className="w-5 h-5" />
              Delivery Options
            </h2>
            
            <div className="space-y-3">
              <label className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                <div className="flex items-center">
                  <input type="radio" name="delivery" defaultChecked className="mr-3" />
                  <div>
                    <p className="font-semibold">Standard Shipping</p>
                    <p className="text-sm text-gray-500">5-7 business days</p>
                  </div>
                </div>
                <span className="font-semibold">{subtotal > 50 ? 'Free' : '$5.99'}</span>
              </label>
              
              <label className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                <div className="flex items-center">
                  <input type="radio" name="delivery" className="mr-3" />
                  <div>
                    <p className="font-semibold">Express Shipping</p>
                    <p className="text-sm text-gray-500">2-3 business days</p>
                  </div>
                </div>
                <span className="font-semibold">$12.99</span>
              </label>
              
              <label className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                <div className="flex items-center">
                  <input type="radio" name="delivery" className="mr-3" />
                  <div>
                    <p className="font-semibold">Next Day Delivery</p>
                    <p className="text-sm text-gray-500">1 business day</p>
                  </div>
                </div>
                <span className="font-semibold">$24.99</span>
              </label>
            </div>
          </div>
        </div>
        
        {/* Order Summary & Payment */}
        <div className="space-y-6">
          {/* Order Summary */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            
            <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <div>
                    <span className="font-medium">{item.name}</span>
                    <span className="text-gray-500 ml-2">x{item.quantity}</span>
                  </div>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            
            <div className="border-t pt-3 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Tax (10%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="border-t pt-2 mt-2">
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-pink-600">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Payment Form */}
          <PaymentForm
            totalAmount={total}
            onPaymentSuccess={handlePaymentSuccess}
            onPaymentError={handlePaymentError}
          />
        </div>
      </div>
    </div>
  );
};

export default Checkout;