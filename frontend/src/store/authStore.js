import create from 'zustand';
import { persist } from 'zustand/middleware';
import api from '../api/client';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,

      login: async (email, password) => {
        try {
          const response = await api.post('/auth/login', { email, password });
          const { accessToken, refreshToken, user } = response.data;

          set({
            user,
            accessToken,
            refreshToken,
            isAuthenticated: true
          });

          localStorage.setItem('accessToken', accessToken);
          localStorage.setItem('refreshToken', refreshToken);

          return { success: true, user };
        } catch (error) {
          return { success: false, error: error.response?.data?.message || 'Login failed' };
        }
      },

      register: async (email, password, firstName, lastName) => {
        try {
          const response = await api.post('/auth/register', {
            email,
            password,
            firstName,
            lastName
          });

          return { success: true, message: 'Registration successful' };
        } catch (error) {
          return { success: false, error: error.response?.data?.message || 'Registration failed' };
        }
      },

      logout: async () => {
        try {
          const refreshToken = localStorage.getItem('refreshToken');
          await api.post('/auth/logout', { refreshToken });
        } catch (error) {
          console.error('Logout error:', error);
        } finally {
          set({
            user: null,
            accessToken: null,
            refreshToken: null,
            isAuthenticated: false
          });

          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
        }
      },

      checkAuth: () => {
        const accessToken = localStorage.getItem('accessToken');
        if (accessToken) {
          set({ accessToken, isAuthenticated: true });
        }
      },

      refreshAccessToken: async () => {
        try {
          const refreshToken = localStorage.getItem('refreshToken');
          const response = await api.post('/auth/refresh', { refreshToken });
          const newAccessToken = response.data.accessToken;

          set({ accessToken: newAccessToken });
          localStorage.setItem('accessToken', newAccessToken);

          return { success: true };
        } catch (error) {
          set({ isAuthenticated: false });
          return { success: false };
        }
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated
      })
    }
  )
);
