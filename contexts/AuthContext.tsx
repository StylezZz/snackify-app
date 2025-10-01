import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '@/lib/types';
import { mockUsers } from '@/data/mockData';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Verificar si hay un usuario logueado en localStorage
    const savedUser = localStorage.getItem('current_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    // Simular llamada a API con delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Buscar usuario en datos mock
    const foundUser = mockUsers.find(u => u.email === email);
    
    if (foundUser) {
      // Validaciones simples para el mock
      const validPasswords: { [key: string]: string } = {
        'admin@cafeteria.edu': 'admin123',
        'juan.perez@estudiante.edu': 'student123',
        'ana.silva@estudiante.edu': 'student123'
      };
      
      if (validPasswords[email] === password) {
        setUser(foundUser);
        localStorage.setItem('current_user', JSON.stringify(foundUser));
        setIsLoading(false);
        return true;
      }
    }
    
    setIsLoading(false);
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('current_user');
  };

  const value: AuthContextType = {
    user,
    login,
    logout,
    isLoading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};