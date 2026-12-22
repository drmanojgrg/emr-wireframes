import { useContext } from 'react';
import { useAuth as useAuthContext } from '@/contexts/AuthContext';

export const useAuth = () => {
  try {
    return useAuthContext();
  } catch (error) {
    // Return a default state when used outside of AuthProvider
    return {
      user: null,
      firebaseUser: null,
      loading: false,
      login: async () => {},
      loginWithGoogle: async () => {},
      logout: async () => {},
      isUR: false,
      isPA: false,
      isAdmin: false,
    };
  }
};
