import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-brand-500 border-t-transparent"></div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role) && user.role !== 'admin') {
    return (
      <div className="max-w-xl mx-auto my-16 p-8 bg-white dark:bg-dark-800 rounded-2xl shadow-airbnb text-center">
        <h2 className="text-2xl font-bold text-rose-600 mb-2">Access Denied</h2>
        <p className="text-slate-600 dark:text-slate-300 mb-6">
          Your account role (<span className="font-semibold capitalize">{user.role}</span>) does not have permission to view this portal.
        </p>
        <a
          href="/"
          className="inline-flex items-center justify-center px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-medium rounded-xl transition"
        >
          Return to Home
        </a>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
