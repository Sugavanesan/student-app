import React, { createContext, useContext, useState, useCallback } from 'react';
import { findUser, createUser, userExists, User } from '../utils/db';
import { showAlert } from '../utils/helpers';

interface AuthContextType {
  user: User | null;
  signIn: (username: string, password: string) => Promise<boolean>;
  signUp: (username: string, phone: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const signIn = useCallback(async (username: string, password: string): Promise<boolean> => {
    try {
      if (!username.trim() || !password.trim()) {
        showAlert('Error', 'Please fill in all fields');
        return false;
      }
      const found = await findUser(username.trim(), password.trim());
      if (!found) {
        showAlert('Error', 'Invalid username or password');
        return false;
      }
      setUser(found);
      return true;
    } catch (e: any) {
      showAlert('Error', e.message);
      return false;
    }
  }, []);

  const signUp = useCallback(async (
    username: string,
    phone: string,
    password: string,
  ): Promise<boolean> => {
    try {
      if (!username.trim() || !password.trim()) {
        showAlert('Error', 'Please fill in all fields');
        return false;
      }
      if (password.length < 6) {
        showAlert('Error', 'Password must be at least 6 characters');
        return false;
      }
      const exists = await userExists(username.trim());
      if (exists) {
        showAlert('Error', 'Username already taken');
        return false;
      }
      await createUser(username.trim(), phone.trim(), password.trim());
      return true;
    } catch (e: any) {
      showAlert('Error', e.message);
      return false;
    }
  }, []);

  const logout = useCallback(() => setUser(null), []);

  return (
    <AuthContext.Provider value={{ user, signIn, signUp, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
