// ==========================================
// HireIQ — Auth Provider
// ==========================================

import React, { createContext, useContext, useState, useCallback } from 'react';
import type { AuthState, User, SignupData } from '../../types/global';

const AuthContext = createContext<AuthState | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    try {
      // TODO: Implement actual API call
      console.log('Login:', email, password);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signup = useCallback(async (data: SignupData) => {
    setIsLoading(true);
    try {
      // TODO: Implement actual API call
      console.log('Signup:', data);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const forgotPassword = useCallback(async (email: string) => {
    // TODO: Implement actual API call
    console.log('Forgot password:', email);
  }, []);

  const resetPassword = useCallback(async (token: string, password: string) => {
    // TODO: Implement actual API call
    console.log('Reset password:', token, password);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        logout,
        forgotPassword,
        resetPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
