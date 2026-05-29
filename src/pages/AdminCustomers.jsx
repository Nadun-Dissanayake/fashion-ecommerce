import React, { useState, useEffect } from 'react';
import { FiSearch, FiEye } from 'react-icons/fi';
import AdminLayout from '../components/AdminLayout';

const AdminCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Mock customers data
    const mockCustomers = [
      { id: 1, name: 'John Doe', email: 'john@example.com', orders: 5, totalSpent: 1249.95, joined: '2024-01-01' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com', orders: 3, totalSpent: 589.97, joined: '2024-01-05' },
      { id: 3, name: 'Mike Johnson', email: 'mike@example.com', orders: 8, totalSpent: 2499.92, joined: '2023-12-15' },
      { id: 4, name: 'Sarah Wilson', email: 'sarah@example.com', orders: 2, totalSpent: 179.98, joined: '2024-01-10' },
    ];
    setCustomers(mockCustomers);
    setLoading(false);
  }, []);

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Customers</h1>
        </div>

        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-4 border-b">
            <div className="relative w-96">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search customers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border rounded-lg"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Name</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Email</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Orders</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Total Spent</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Joined Date</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium">{customer.name}</td>
                    <td className="px-6 py-4">{customer.email}</td>
                    <td className="px-6 py-4">{customer.orders}</td>
                    <td className="px-6 py-4 font-semibold">${customer.totalSpent}</td>
                    <td className="px-6 py-4">{customer.joined}</td>
                    <td className="px-6 py-4">
                      <button className="p-1 text-blue-600 hover:bg-blue-50 rounded">
                        <FiEye size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminCustomers;