import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Package, MapPin, CheckCircle, Truck, Clock, Home } from 'lucide-react';

const TrackOrder = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [trackingHistory, setTrackingHistory] = useState([]);

  useEffect(() => {
    // Mock tracking data - In production, fetch from API
    const mockOrder = {
      id: orderId,
      status: 'Shipped',
      estimatedDelivery: '2024-01-25',
      carrier: 'FastShip Express',
      trackingNumber: 'TRK123456789',
      items: [
        { name: 'Floral Summer Dress', quantity: 1 },
        { name: 'Elegant Handbag', quantity: 1 }
      ],
      shippingAddress: {
        street: '123 Fashion Street',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA'
      }
    };

    const mockHistory = [
      { status: 'Order Placed', date: '2024-01-20 10:30 AM', location: 'Online', completed: true },
      { status: 'Order Confirmed', date: '2024-01-20 11:15 AM', location: 'System', completed: true },
      { status: 'Processing', date: '2024-01-21 09:00 AM', location: 'Warehouse', completed: true },
      { status: 'Shipped', date: '2024-01-22 02:30 PM', location: 'Distribution Center', completed: true },
      { status: 'Out for Delivery', date: 'Expected soon', location: 'Local Facility', completed: false },
      { status: 'Delivered', date: 'Pending', location: 'Your address', completed: false }
    ];

    setTimeout(() => {
      setOrder(mockOrder);
      setTrackingHistory(mockHistory);
      setLoading(false);
    }, 1000);
  }, [orderId]);

  const getStatusStep = (currentStatus, stepStatus) => {
    const steps = ['Order Placed', 'Order Confirmed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'];
    const currentIndex = steps.indexOf(currentStatus);
    const stepIndex = steps.indexOf(stepStatus);
    
    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'current';
    return 'pending';
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
        <p className="mt-4 text-gray-600">Loading tracking information...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <Package className="w-24 h-24 mx-auto text-gray-400 mb-6" />
        <h2 className="text-2xl font-bold mb-4">Order Not Found</h2>
        <p className="text-gray-600 mb-8">We couldn't find an order with ID: {orderId}</p>
        <Link
          to="/orders"
          className="bg-pink-600 text-white px-6 py-3 rounded-lg inline-block hover:bg-pink-700 transition"
        >
          View My Orders
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Link to="/orders" className="text-pink-600 hover:underline inline-flex items-center gap-2">
          ← Back to Orders
        </Link>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h1 className="text-2xl font-bold mb-2">Track Your Order</h1>
        <p className="text-gray-600">Order #{order.id}</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 pt-6 border-t">
          <div>
            <p className="text-sm text-gray-600">Current Status</p>
            <p className="font-semibold text-lg text-pink-600">{order.status}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Estimated Delivery</p>
            <p className="font-semibold">{new Date(order.estimatedDelivery).toLocaleDateString()}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Carrier</p>
            <p className="font-semibold">{order.carrier}</p>
            <p className="text-sm text-gray-600">Tracking: {order.trackingNumber}</p>
          </div>
        </div>
      </div>
      
      {/* Tracking Timeline */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-bold mb-6">Delivery Timeline</h2>
        <div className="relative">
          {trackingHistory.map((step, index) => {
            const stepStatus = getStatusStep(order.status, step.status);
            return (
              <div key={index} className="flex mb-8 last:mb-0">
                <div className="flex flex-col items-center mr-4">
                  <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center
                    ${stepStatus === 'completed' ? 'bg-green-600' : 
                      stepStatus === 'current' ? 'bg-pink-600 animate-pulse' : 
                      'bg-gray-300'}
                  `}>
                    {stepStatus === 'completed' ? (
                      <CheckCircle className="w-5 h-5 text-white" />
                    ) : stepStatus === 'current' ? (
                      <Truck className="w-5 h-5 text-white" />
                    ) : (
                      <Clock className="w-5 h-5 text-white" />
                    )}
                  </div>
                  {index < trackingHistory.length - 1 && (
                    <div className={`w-0.5 h-12 mt-2 ${
                      stepStatus === 'completed' ? 'bg-green-600' : 'bg-gray-300'
                    }`}></div>
                  )}
                </div>
                <div className="flex-1">
                  <h3 className={`font-semibold ${
                    stepStatus === 'completed' ? 'text-green-600' :
                    stepStatus === 'current' ? 'text-pink-600' :
                    'text-gray-500'
                  }`}>
                    {step.status}
                  </h3>
                  <p className="text-sm text-gray-600">{step.date}</p>
                  <p className="text-sm text-gray-500">{step.location}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Order Summary */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">Order Summary</h2>
          <div className="space-y-2">
            {order.items.map((item, index) => (
              <div key={index} className="flex justify-between">
                <span>{item.name} x{item.quantity}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Shipping Address */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            Shipping Address
          </h2>
          <div className="text-gray-600">
            <p>{order.shippingAddress.street}</p>
            <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
            <p>{order.shippingAddress.country}</p>
          </div>
        </div>
      </div>
      
      {/* Need Help */}
      <div className="mt-8 bg-pink-50 rounded-lg p-6 text-center">
        <h3 className="font-semibold text-lg mb-2">Need Help?</h3>
        <p className="text-gray-600 mb-4">
          If you have any questions about your order, our customer support team is here to help.
        </p>
        <button className="bg-pink-600 text-white px-6 py-2 rounded-lg hover:bg-pink-700 transition">
          Contact Support
        </button>
      </div>
    </div>
  );
};

export default TrackOrder;