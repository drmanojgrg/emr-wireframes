'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { auth, googleProvider } from '@/lib/firebase';
import { 
  signInWithPopup, 
  signOut as firebaseSignOut, 
  onAuthStateChanged,
  User as FirebaseUser 
} from 'firebase/auth';
import { User } from '@/types';

interface AuthContextType {
  user: User | null;
  firebaseUser: FirebaseUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  isUR: boolean;
  isPA: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if Firebase is available
    if (!auth) {
      if (process.env.NODE_ENV === 'development') {
        console.log('🔥 Firebase Auth disabled - using mock authentication');
      }
      // Mock authentication for demo
      const mockUser: User = {
        uid: 'mock-user-1',
        email: 'demo@kentprovidence.org',
        displayName: 'Demo PA Physician',
        role: 'PA',
        department: 'Utilization Review',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      setUser(mockUser);
      setLoading(false);
      return;
    }

    // Real Firebase authentication
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setFirebaseUser(firebaseUser);
        
        // Create user object from Firebase user
        const appUser: User = {
          uid: firebaseUser.uid,
          email: firebaseUser.email || '',
          displayName: firebaseUser.displayName || 'User',
          role: firebaseUser.email === 'drmanojgrg@gmail.com' ? 'ADMIN' : 'PA',
          department: 'Utilization Review',
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date()
        };
        setUser(appUser);
      } else {
        setFirebaseUser(null);
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    if (!auth) {
      console.log('🔥 Mock login:', { email, password });
      // Mock successful login
      const mockUser: User = {
        uid: 'mock-user-1',
        email,
        displayName: 'Demo PA Physician',
        role: 'PA',
        department: 'Utilization Review',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      setUser(mockUser);
      return;
    }

    // Real Firebase login would use signInWithEmailAndPassword here
    throw new Error('Email/password login not implemented yet - use Google sign in');
  };

  const loginWithGoogle = async () => {
    if (!auth) {
      console.log('🔥 Mock Google login');
      return;
    }

    try {
      console.log('🔐 Attempting Google sign-in...');
      const result = await signInWithPopup(auth, googleProvider);
      console.log('✅ Google sign in successful:', result.user.email);
      // User will be set automatically by onAuthStateChanged
    } catch (error: any) {
      console.error('❌ Google sign in error:', error.code, error.message);
      throw error;
    }
  };

  const logout = async () => {
    if (!auth) {
      console.log('🔥 Mock logout');
      setUser(null);
      setFirebaseUser(null);
      return;
    }

    try {
      await firebaseSignOut(auth);
      // User will be cleared automatically by onAuthStateChanged
    } catch (error: any) {
      console.error('❌ Sign out error:', error.message);
      throw error;
    }
  };

  // Determine user roles
  const isUR = user?.role === 'UR';
  const isPA = user?.role === 'PA';
  const isAdmin = user?.role === 'ADMIN';

  return (
    <AuthContext.Provider
      value={{
        user,
        firebaseUser,
        loading,
        login,
        loginWithGoogle,
        logout,
        isUR,
        isPA,
        isAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
