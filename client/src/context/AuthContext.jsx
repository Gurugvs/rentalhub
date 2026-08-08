import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('rental_token') || null);
  const [loading, setLoading] = useState(true);
  const [unverifiedEmail, setUnverifiedEmail] = useState(null);

  // Check auth state on mount
  const fetchCurrentUser = useCallback(async () => {
    const storedToken = localStorage.getItem('rental_token');
    if (!storedToken) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const res = await api.get('/auth/me');
      if (res.data.success && res.data.user) {
        setUser(res.data.user);
      } else {
        logout();
      }
    } catch (err) {
      console.warn('[AuthContext] Session expired or invalid:', err.response?.data?.message || err.message);
      logout();
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCurrentUser();
  }, [fetchCurrentUser]);

  // Register User
  const register = async (formData) => {
    const res = await api.post('/auth/register', formData);
    if (res.data.success) {
      setUnverifiedEmail(res.data.email);
    }
    return res.data;
  };

  // Verify OTP
  const verifyOtp = async (email, otp) => {
    const res = await api.post('/auth/verify-otp', { email, otp });
    if (res.data.success && res.data.token) {
      localStorage.setItem('rental_token', res.data.token);
      setToken(res.data.token);
      setUser(res.data.user);
      setUnverifiedEmail(null);
    }
    return res.data;
  };

  // Resend OTP
  const resendOtp = async (email) => {
    const res = await api.post('/auth/send-otp', { email });
    return res.data;
  };

  // Login
  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    if (res.data.success && res.data.token) {
      localStorage.setItem('rental_token', res.data.token);
      setToken(res.data.token);
      setUser(res.data.user);
      setUnverifiedEmail(null);
    }
    return res.data;
  };

  // Forgot Password
  const forgotPassword = async (email) => {
    const res = await api.post('/auth/forgot-password', { email });
    return res.data;
  };

  // Reset Password
  const resetPassword = async (email, otp, newPassword) => {
    const res = await api.post('/auth/reset-password', { email, otp, newPassword });
    return res.data;
  };

  // Update Profile
  const updateProfile = async (profileData) => {
    const res = await api.put('/auth/profile', profileData);
    if (res.data.success && res.data.user) {
      setUser(res.data.user);
    }
    return res.data;
  };

  // Logout
  const logout = () => {
    localStorage.removeItem('rental_token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        unverifiedEmail,
        setUnverifiedEmail,
        isAuthenticated: Boolean(user && token),
        isAdmin: user?.role === 'admin',
        isOwner: user?.role === 'owner',
        isClient: user?.role === 'client',
        login,
        register,
        verifyOtp,
        resendOtp,
        forgotPassword,
        resetPassword,
        updateProfile,
        logout,
        refreshUser: fetchCurrentUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
