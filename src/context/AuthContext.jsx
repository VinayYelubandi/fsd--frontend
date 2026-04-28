import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authService } from '../services/authService';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    if (stored && token) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (credentials) => {
    try {
      const { data } = await authService.login(credentials);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setUser(data.user);
      toast.success(`Welcome back, ${data.user.firstName}!`);
      return data.user;
    } catch (error) {
      let message = 'Login failed. Please try again.';
      if (!error.response) {
        message = 'Cannot connect to server. Make sure the backend is running.';
      } else if (error.response.status === 401) {
        message = 'Invalid email or password.';
      } else if (error.response.data?.message) {
        message = error.response.data.message;
      }
      toast.error(message);
      throw error;
    }
  }, []);

  const register = useCallback(async (userData) => {
    try {
      const { data } = await authService.register(userData);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setUser(data.user);
      toast.success('Registration successful! Welcome aboard 🎉');
      return data.user;
    } catch (error) {
      let message = 'Registration failed. Please try again.';
      if (!error.response) {
        message = 'Cannot connect to server. Make sure the backend is running.';
      } else if (error.response.status === 409) {
        message = 'This email is already registered. Please login instead.';
      } else if (error.response.status === 400) {
        const errs = error.response.data?.errors;
        message = errs ? Object.values(errs).join(', ') : error.response.data?.message || message;
      } else if (error.response.data?.message) {
        message = error.response.data.message;
      }
      toast.error(message);
      throw error;
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    toast.success('Logged out successfully');
  }, []);

  const updateUser = useCallback((updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  }, []);

  const isAdmin = user?.role === 'ADMIN';
  const isStudent = user?.role === 'STUDENT';
  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      register,
      logout,
      updateUser,
      isAdmin,
      isStudent,
      isAuthenticated,
    }}>
      {children}
    </AuthContext.Provider>
  );
};
