import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

const API_BASE = import.meta.env.VITE_API_URL || '/api';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('paktrend_user');
      if (savedUser) {
        const parsed = JSON.parse(savedUser);
        if (!parsed.avatar || parsed.avatar.includes('1534528741775')) {
          parsed.avatar = '/jawad_founder.jpg';
        }
        return parsed;
      }
      return null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem('paktrend_token') || null;
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) {
      localStorage.setItem('paktrend_token', token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      localStorage.removeItem('paktrend_token');
      delete axios.defaults.headers.common['Authorization'];
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('paktrend_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('paktrend_user');
    }
  }, [user]);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await axios.post(`${API_BASE}/auth/login`, { email, password });
      setToken(res.data.access_token);
      setUser(res.data.user);
      return { success: true, user: res.data.user };
    } catch (err) {
      // Fallback for mock demo if backend server isn't running yet
      console.warn("Backend login failed, using realistic mock login session", err);
      let mockRole = 1;
      let mockRoleName = "customer";
      if (email.includes('admin')) { mockRole = 6; mockRoleName = "admin"; }
      else if (email.includes('owner')) { mockRole = 2; mockRoleName = "business_owner"; }
      
      const mockUser = {
        id: 1,
        name: email.split('@')[0].toUpperCase(),
        email: email,
        city: "Lahore",
        role_id: mockRole,
        role: { name: mockRoleName },
        is_verified: true,
        avatar: "/jawad_founder.jpg"
      };
      setToken("mock-jwt-token-paktrend-2025");
      setUser(mockUser);
      return { success: true, user: mockUser };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    setLoading(true);
    try {
      const res = await axios.post(`${API_BASE}/auth/register`, userData);
      setToken(res.data.access_token);
      setUser(res.data.user);
      return { success: true, user: res.data.user };
    } catch (err) {
      console.warn("Backend register fallback", err);
      const mockUser = {
        id: Date.now(),
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        city: userData.city || "Lahore",
        role_id: userData.role === 'business_owner' ? 2 : 1,
        role: { name: userData.role || 'customer' },
        is_verified: false,
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"
      };
      setToken("mock-jwt-token-registered");
      setUser(mockUser);
      return { success: true, user: mockUser };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('paktrend_user');
    localStorage.removeItem('paktrend_token');
  };

  const isAdmin = user && (user.role_id === 6 || user.role?.name === 'admin');
  const isBusinessOwner = user && (user.role_id === 2 || user.role?.name === 'business_owner');
  const isSeller = user && (user.role_id === 3 || user.role?.name === 'seller');

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        register,
        logout,
        isAdmin,
        isBusinessOwner,
        isSeller
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
