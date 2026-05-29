import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FiPackage, 
  FiUsers, 
  FiShoppingBag, 
  FiDollarSign,
  FiTrendingUp,
  FiArrowUp,
  FiArrowDown,
  FiStar,
  FiTruck,
  FiCheckCircle,
  FiClock
} from 'react-icons/fi';
import AdminLayout from '../components/AdminLayout';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalCustomers: 0,
    totalRevenue: 0,
    monthlyGrowth: 0
  });

  useEffect(() => {
    // Check if user is admin
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (!user || user.role !== 'ADMIN') {
      navigate('/login');
      return;
    }

    // Mock stats data
    setTimeout(() => {
      setStats({
        totalProducts: 156,
        totalOrders: 1234,
        totalCustomers: 890,
        totalRevenue: 45678,
        monthlyGrowth: 12.5
      });
      setLoading(false);
    }, 1000);
  }, [navigate]);

  const recentOrders = [
    { id: 'ORD-001', customer: 'John Doe', amount: 299.99, status: 'Delivered', date: '2024-01-15' },
    { id: 'ORD-002', customer: 'Jane Smith', amount: 159.99, status: 'Processing', date: '2024-01-14' },
    { id: 'ORD-003', customer: 'Mike Johnson', amount: 499.99, status: 'Shipped', date: '2024-01-14' },
    { id: 'ORD-004', customer: 'Sarah Wilson', amount: 89.99, status: 'Pending', date: '2024-01-13' },
  ];

  const topProducts = [
    { name: 'Havic HV G-92 Gamepad', sales: 245, revenue: 47040 },
    { name: 'Smart Watch Series 5', sales: 189, revenue: 56697 },
    { name: 'Wireless Earbuds Pro', sales: 156, revenue: 20279 },
    { name: 'Mechanical Keyboard', sales: 134, revenue: 12066 },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-primary to-red-500 rounded-2xl p-8 text-white">
          <h2 className="text-3xl font-bold mb-2">Welcome back, Admin!</h2>
          <p className="opacity-90">Here's what's happening with your store today.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <FiPackage className="text-blue-600" size={24} />
              </div>
              <span className="text-green-600 text-sm flex items-center gap-1">
                <FiTrendingUp size={14} />
                +12%
              </span>
            </div>
            <h3 className="text-2xl font-bold">{stats.totalProducts}</h3>
            <p className="text-gray-500 text-sm">Total Products</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-100 p-3 rounded-lg">
                <FiShoppingBag className="text-green-600" size={24} />
              </div>
              <span className="text-green-600 text-sm flex items-center gap-1">
                <FiTrendingUp size={14} />
                +8%
              </span>
            </div>
            <h3 className="text-2xl font-bold">{stats.totalOrders}</h3>
            <p className="text-gray-500 text-sm">Total Orders</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-purple-100 p-3 rounded-lg">
                <FiUsers className="text-purple-600" size={24} />
              </div>
              <span className="text-green-600 text-sm flex items-center gap-1">
                <FiTrendingUp size={14} />
                +15%
              </span>
            </div>
            <h3 className="text-2xl font-bold">{stats.totalCustomers}</h3>
            <p className="text-gray-500 text-sm">Total Customers</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-yellow-100 p-3 rounded-lg">
                <FiDollarSign className="text-yellow-600" size={24} />
              </div>
              <span className="text-green-600 text-sm flex items-center gap-1">
                <FiTrendingUp size={14} />
                +{stats.monthlyGrowth}%
              </span>
            </div>
            <h3 className="text-2xl font-bold">${stats.totalRevenue.toLocaleString()}</h3>
            <p className="text-gray-500 text-sm">Total Revenue</p>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Orders */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">Recent Orders</h3>
              <button className="text-primary text-sm hover:underline">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 text-sm font-semibold text-gray-600">Order ID</th>
                    <th className="text-left py-3 text-sm font-semibold text-gray-600">Customer</th>
                    <th className="text-left py-3 text-sm font-semibold text-gray-600">Amount</th>
                    <th className="text-left py-3 text-sm font-semibold text-gray-600">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-b last:border-0">
                      <td className="py-3 text-sm">{order.id}</td>
                      <td className="py-3 text-sm">{order.customer}</td>
                      <td className="py-3 text-sm font-semibold">${order.amount}</td>
                      <td className="py-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                          order.status === 'Processing' ? 'bg-blue-100 text-blue-700' :
                          order.status === 'Shipped' ? 'bg-purple-100 text-purple-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Top Products */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-bold mb-4">Top Selling Products</h3>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-primary font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{product.name}</p>
                      <p className="text-xs text-gray-500">{product.sales} sales</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">${product.revenue.toLocaleString()}</p>
                    <p className="text-xs text-gray-500">Revenue</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button 
              onClick={() => navigate('/admin/products')}
              className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <FiPackage size={24} className="text-primary" />
              <span className="text-sm font-medium">Add Product</span>
            </button>
            <button 
              onClick={() => navigate('/admin/orders')}
              className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <FiShoppingBag size={24} className="text-primary" />
              <span className="text-sm font-medium">View Orders</span>
            </button>
            <button 
              onClick={() => navigate('/admin/customers')}
              className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <FiUsers size={24} className="text-primary" />
              <span className="text-sm font-medium">Manage Customers</span>
            </button>
            <button 
              onClick={() => navigate('/admin/settings')}
              className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <FiSettings size={24} className="text-primary" />
              <span className="text-sm font-medium">Settings</span>
            </button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;