// src/pages/AdminDashboard.js
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateProductStatus } from '../store/slices/productSlice';
import ProductCard from '../components/common/ProductCard';

const AdminDashboard = () => {
  const { products } = useSelector((state) => state.products);
  const dispatch = useDispatch();
  const [stats] = useState({
    totalProducts: 150,
    pendingApprovals: 12,
    totalSellers: 45,
    totalRevenue: 125000,
  });

  const handleStatusUpdate = (productId, status) => {
    dispatch(updateProductStatus({ id: productId, status }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-600">Total Products</h3>
          <p className="text-3xl font-bold text-blue-600">{stats.totalProducts}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-600">Pending Approvals</h3>
          <p className="text-3xl font-bold text-yellow-600">{stats.pendingApprovals}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-600">Active Sellers</h3>
          <p className="text-3xl font-bold text-green-600">{stats.totalSellers}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-600">Total Revenue</h3>
          <p className="text-3xl font-bold text-purple-600">${stats.totalRevenue.toLocaleString()}</p>
        </div>
      </div>

      {/* Pending Products Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Pending Approvals</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products
            .filter(p => p.status === 'pending')
            .map(product => (
              <div key={product.id} className="bg-white rounded-lg shadow p-4">
                <ProductCard product={product} />
                <div className="mt-4 flex space-x-2">
                  <button
                    onClick={() => handleStatusUpdate(product.id, 'approved')}
                    className="flex-1 bg-green-500 text-white py-2 rounded hover:bg-green-600"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleStatusUpdate(product.id, 'rejected')}
                    className="flex-1 bg-red-500 text-white py-2 rounded hover:bg-red-600"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* All Products Section */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">All Products</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow rounded-lg">
            <thead>
              <tr className="bg-gray-100">
                <th className="py-3 px-4 text-left">Product</th>
                <th className="py-3 px-4 text-left">Price</th>
                <th className="py-3 px-4 text-left">Stock</th>
                <th className="py-3 px-4 text-left">Status</th>
                <th className="py-3 px-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product.id} className="border-t">
                  <td className="py-3 px-4">
                    <div className="flex items-center">
                      <img src={product.image} alt={product.name} className="w-10 h-10 rounded mr-3" />
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-gray-600">{product.category}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">${product.price.toFixed(2)}</td>
                  <td className="py-3 px-4">{product.stock}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      product.status === 'approved' 
                        ? 'bg-green-100 text-green-800' 
                        : product.status === 'pending' 
                        ? 'bg-yellow-100 text-yellow-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <select
                      value={product.status}
                      onChange={(e) => handleStatusUpdate(product.id, e.target.value)}
                      className="border rounded px-2 py-1 text-sm"
                    >
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;