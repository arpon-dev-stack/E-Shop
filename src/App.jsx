// src/App.js
import React from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router';
import { useSelector } from 'react-redux';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import SellerDashboard from './pages/SellerDashboard';
import LandingPage from './pages/LandingPage';
import ProductDetail from './pages/ProductDetail';
import Navbar from './components/common/Navbar';
import AdminOrders from './pages/AdminOrders';
import SellerOrders from './pages/SellerOrders';

// Protected Route Component
const ProtectedRoute = ({ role, children }) => {
  const { isAuthenticated, userRole } = useSelector((state) => state.auth);
  
  if (!isAuthenticated || (role && userRole !== role)) {
    return <Navigate to="/login" replace />;
  }
  
  return children ? children : <Outlet />;
};

function App() {
  return (
    <div className="h-auto bg-gray-50">
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        
        {/* Admin Routes */}
        <Route element={<ProtectedRoute role="admin" />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/orders" element={<AdminOrders />} />
        </Route>
        
        {/* Seller Routes */}
        <Route element={<ProtectedRoute role="seller" />}>
          <Route path="/seller" element={<SellerDashboard />} />
          <Route path="/seller/orders" element={<SellerOrders />} />
        </Route>
        
        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;