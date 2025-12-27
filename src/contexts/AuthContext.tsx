import { router } from 'expo-router';
import React, { createContext, useContext, useState } from 'react';
import { api } from '../services/api/MockApi';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  signIn: (username: string, pin: string) => Promise<void>;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

// This hook can be used to access the user info.
export function useAuth() {
  return useContext(AuthContext);
}

// This provider should wrap the root layout.
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Check if user is already logged in (e.g. from storage - skipping for MVP, assuming fresh start)
  
  const signIn = async (username: string, pin: string) => {
    setIsLoading(true);
    try {
      const response = await api.login(username, pin);
      console.log('Login success:', response);
      setUser(response.user);
      router.replace('/(tabs)');
    } catch (error) {
        console.error("Login failed", error);
        throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = () => {
    setUser(null);
    router.replace('/login');
  };

  return (
    <AuthContext.Provider
      value={{
        signIn,
        signOut,
        user,
        isLoading,
      }}>
      {children}
    </AuthContext.Provider>
  );
}
