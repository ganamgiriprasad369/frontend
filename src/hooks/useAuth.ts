import { useState, useCallback } from 'react';
import authService from '@/services/auth/authService';
import { useNavigate } from 'react-router-dom';
import { UserRole } from '@/types/user/base';

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export const useAuth = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const response = await authService.login({ email, password });
      // The backend returns the user data in response.data.user
      if (response.data?.user) {
        const userData = response.data.user;
        setUser(userData);
        // Save the user ID from the auth database in localStorage
        localStorage.setItem('userId', userData.id);
        // Also save the auth token
        localStorage.setItem('token', userData.token);
      }
      return response;
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Login failed' };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await authService.logout();
      setUser(null);
      // Remove auth data from localStorage on logout
      localStorage.removeItem('userId');
      localStorage.removeItem('token');
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  }, [navigate]);

  const isAuthenticated = useCallback(() => {
    return authService.isAuthenticated();
  }, []);

  return {
    user,
    isLoading,
    login,
    logout,
    isAuthenticated
  };
};
