import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';

// Common
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import ProtectedRoute from './components/common/ProtectedRoute';

// Public Pages
import HomePage from './pages/public/HomePage';
import ExplorePage from './pages/public/ExplorePage';
import PropertyDetailsPage from './pages/public/PropertyDetailsPage';

// Auth Pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import VerifyOtpPage from './pages/auth/VerifyOtpPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';

// Client Portal
import ClientDashboard from './pages/client/ClientDashboard';
import ClientFavoritesPage from './pages/client/ClientFavoritesPage';
import ClientInquiriesPage from './pages/client/ClientInquiriesPage';

// Owner Portal
import OwnerDashboard from './pages/owner/OwnerDashboard';
import MyPropertiesPage from './pages/owner/MyPropertiesPage';
import AddEditPropertyPage from './pages/owner/AddEditPropertyPage';
import OwnerInquiriesPage from './pages/owner/OwnerInquiriesPage';

// Admin Portal
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageOwnersPage from './pages/admin/ManageOwnersPage';
import ManageClientsPage from './pages/admin/ManageClientsPage';
import ManagePropertiesPage from './pages/admin/ManagePropertiesPage';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ToastProvider>
          <Router>
            <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-dark-900 text-slate-900 dark:text-slate-100 transition-colors duration-200 font-sans">
              <Navbar />

              <main className="flex-grow">
                <Routes>
                  {/* Public Pages */}
                  <Route path="/" element={<HomePage />} />
                  <Route path="/explore" element={<ExplorePage />} />
                  <Route path="/properties/:id" element={<PropertyDetailsPage />} />

                  {/* Auth */}
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/verify-otp" element={<VerifyOtpPage />} />
                  <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                  <Route path="/reset-password" element={<ResetPasswordPage />} />

                  {/* Client Portal */}
                  <Route
                    path="/client"
                    element={
                      <ProtectedRoute allowedRoles={['client']}>
                        <ClientDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/client/favorites"
                    element={
                      <ProtectedRoute allowedRoles={['client']}>
                        <ClientFavoritesPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/client/inquiries"
                    element={
                      <ProtectedRoute allowedRoles={['client']}>
                        <ClientInquiriesPage />
                      </ProtectedRoute>
                    }
                  />

                  {/* Owner Portal */}
                  <Route
                    path="/owner"
                    element={
                      <ProtectedRoute allowedRoles={['owner']}>
                        <OwnerDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/owner/properties"
                    element={
                      <ProtectedRoute allowedRoles={['owner']}>
                        <MyPropertiesPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/owner/add-property"
                    element={
                      <ProtectedRoute allowedRoles={['owner']}>
                        <AddEditPropertyPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/owner/edit-property/:id"
                    element={
                      <ProtectedRoute allowedRoles={['owner']}>
                        <AddEditPropertyPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/owner/inquiries"
                    element={
                      <ProtectedRoute allowedRoles={['owner']}>
                        <OwnerInquiriesPage />
                      </ProtectedRoute>
                    }
                  />

                  {/* Admin Portal */}
                  <Route
                    path="/admin"
                    element={
                      <ProtectedRoute allowedRoles={['admin']}>
                        <AdminDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/owners"
                    element={
                      <ProtectedRoute allowedRoles={['admin']}>
                        <ManageOwnersPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/clients"
                    element={
                      <ProtectedRoute allowedRoles={['admin']}>
                        <ManageClientsPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/properties"
                    element={
                      <ProtectedRoute allowedRoles={['admin']}>
                        <ManagePropertiesPage />
                      </ProtectedRoute>
                    }
                  />

                  {/* 404 Fallback */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>

              <Footer />
            </div>
          </Router>
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
