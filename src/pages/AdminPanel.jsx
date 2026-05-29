import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate, useNavigate } from 'react-router-dom';
import { ShoppingBag, Package, Users, LayoutDashboard, LogOut, MessageCircle } from 'lucide-react';
import ProductsTab from '../components/admin/ProductsTab';
import OrdersTab from '../components/admin/OrdersTab';
import UsersTab from '../components/admin/UsersTab';
import AdminChat from '../components/admin/AdminChat';
import toast from 'react-hot-toast';

const AdminPanel = () => {
  const { isAdmin, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const navigate = useNavigate();

  if (!isAdmin) {
    return <Navigate to="/" />;
  }

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const tabs = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard, component: null },
    { id: 'products', name: 'Products', icon: ShoppingBag, component: <ProductsTab /> },
    { id: 'orders', name: 'Orders', icon: Package, component: <OrdersTab /> },
    { id: 'users', name: 'Users', icon: Users, component: <UsersTab /> },
    { id: 'chat', name: 'Live Chat', icon: MessageCircle, component: <AdminChat /> },
  ];

  // Dashboard component
  const DashboardTab = () => {
    return (
      <div>
        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-r from-pink-500 to-pink-600 rounded-lg p-6 text-white">
            <p className="text-sm opacity-90">Total Products</p>
            <p className="text-3xl font-bold mt-2">156</p>
          </div>
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white">
            <p className="text-sm opacity-90">Total Orders</p>
            <p className="text-3xl font-bold mt-2">1,234</p>
          </div>
          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-6 text-white">
            <p className="text-sm opacity-90">Total Customers</p>
            <p className="text-3xl font-bold mt-2">890</p>
          </div>
          <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-6 text-white">
            <p className="text-sm opacity-90">Total Revenue</p>
            <p className="text-3xl font-bold mt-2">$45,678</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b">
              <span>New order #ORD001 from John Doe</span>
              <span className="text-sm text-gray-500">2 minutes ago</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b">
              <span>Product "Floral Summer Dress" added</span>
              <span className="text-sm text-gray-500">1 hour ago</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b">
              <span>New user registered: jane@example.com</span>
              <span className="text-sm text-gray-500">3 hours ago</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const currentTab = tabs.find(tab => tab.id === activeTab);
  const TabComponent = activeTab === 'dashboard' ? DashboardTab : currentTab?.component;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header with Logout Button */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
        
        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 font-medium transition-all duration-200 ${
                activeTab === tab.id 
                  ? 'text-pink-600 border-b-2 border-pink-600' 
                  : 'text-gray-600 hover:text-pink-600'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.name}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div>
          {TabComponent}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;