import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Package, Clock, CheckCircle, XCircle, Truck, Eye } from 'lucide-react';

const Orders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock orders data - In production, fetch from API
    const mockOrders = [
      {
        id: 'ORD001',
        date: '2024-01-20',
        total: 149.97,
        status: 'Delivered',
        items: [
          { name: 'Floral Summer Dress', quantity: 1, price: 49.99 },
          { name: 'Elegant Handbag', quantity: 1, price: 79.99 }
        ],
        tracking: 'TRK123456789',
        estimatedDelivery: '2024-01-25'
      },
      {
        id: 'ORD002',
        date: '2024-01-15',
        total: 89.99,
        status: 'Shipped',
        items: [
          { name: 'Denim Jacket', quantity: 1, price: 89.99 }
        ],
        tracking: 'TRK987654321',
        estimatedDelivery: '2024-01-22'
      },
      {
        id: 'ORD003',
        date: '2024-01-10',
        total: 34.99,
        status: 'Processing',
        items: [
          { name: 'Statement Necklace', quantity: 1, price: 34.99 }
        ],
        tracking: null,
        estimatedDelivery: '2024-01-28'
      }
    ];
    
    setTimeout(() => {
      setOrders(mockOrders);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusIcon = (status) => {
    switch(status) {
      case 'Delivered':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'Shipped':
        return <Truck className="w-5 h-5 text-blue-600" />;
      case 'Processing':
        return <Clock className="w-5 h-5 text-yellow-600" />;
      default:
        return <Package className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Delivered':
        return 'bg-green-100 text-green-800';
      case 'Shipped':
        return 'bg-blue-100 text-blue-800';
      case 'Processing':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <Package className="w-24 h-24 mx-auto text-gray-400 mb-6" />
        <h2 className="text-2xl font-bold mb-4">Please Login to View Orders</h2>
        <p className="text-gray-600 mb-8">You need to be logged in to see your order history</p>
        <Link
          to="/login"
          className="bg-pink-600 text-white px-6 py-3 rounded-lg inline-block hover:bg-pink-700 transition"
        >
          Login Now
        </Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
        <p className="mt-4 text-gray-600">Loading your orders...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">My Orders</h1>
      <p className="text-gray-600 mb-8">View and track your order history</p>
      
      {orders.length === 0 ? (
        <div className="text-center py-12">
          <Package className="w-20 h-20 mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold mb-2">No orders yet</h3>
          <p className="text-gray-600 mb-6">Start shopping to see your orders here</p>
          <Link
            to="/products"
            className="bg-pink-600 text-white px-6 py-2 rounded-lg inline-block hover:bg-pink-700"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              {/* Order Header */}
              <div className="bg-gray-50 px-6 py-4 border-b">
                <div className="flex flex-wrap justify-between items-center gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Order #{order.id}</p>
                    <p className="text-sm text-gray-600">Placed on {new Date(order.date).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)} flex items-center gap-2`}>
                      {getStatusIcon(order.status)}
                      {order.status}
                    </div>
                    <Link
                      to={`/track/${order.id}`}
                      className="text-pink-600 hover:underline text-sm flex items-center gap-1"
                    >
                      <Eye className="w-4 h-4" />
                      Track Order
                    </Link>
                  </div>
                </div>
              </div>
              
              {/* Order Items */}
              <div className="px-6 py-4">
                <div className="space-y-3">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                      </div>
                      <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Order Footer */}
              <div className="bg-gray-50 px-6 py-4 border-t flex flex-wrap justify-between items-center">
                <div>
                  {order.tracking && (
                    <p className="text-sm text-gray-600">
                      Tracking Number: <span className="font-mono">{order.tracking}</span>
                    </p>
                  )}
                  <p className="text-sm text-gray-600">
                    Estimated Delivery: {new Date(order.estimatedDelivery).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Total Amount</p>
                  <p className="text-2xl font-bold text-pink-600">${order.total.toFixed(2)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;