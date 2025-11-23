import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { AuthState, AuthUser, LoginCredentials } from '../types';
import { getRolePermissions } from '../data/roles';

interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<boolean>;
  logout: () => void;
  hasPermission: (permission: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    loading: true
  });

  // Verificar autenticación al cargar
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const userData = localStorage.getItem('userData');
    
    if (token && userData) {
      setAuthState({
        user: JSON.parse(userData),
        isAuthenticated: true,
        loading: false
      });
    } else {
      setAuthState(prev => ({ ...prev, loading: false }));
    }
  }, []);

  const login = async (credentials: LoginCredentials): Promise<boolean> => {
    try {
      // Simular delay de red
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Obtener usuarios del sistema desde JSON Server
      const response = await fetch('http://localhost:3001/systemUsers');
      const systemUsers = await response.json();

      // Buscar usuario
      const systemUser = systemUsers.find((u: any) => 
        u.username === credentials.username
      );

      if (!systemUser) {
        console.log('Usuario no encontrado');
        return false;
      }

      if (systemUser.status !== 'active') {
        console.log('Usuario inactivo');
        return false;
      }

      // Verificar contraseña
      // Si el usuario tiene password en la BD, usarlo, sino usar '123456'
      const validPassword = systemUser.password || '123456';
      
      if (credentials.password !== validPassword) {
        console.log('Contraseña incorrecta');
        return false;
      }

      // Obtener permisos del rol (incluye personalizados)
      const rolePermissions = await getRolePermissions(systemUser.role);
      
      const user: AuthUser = {
        id: systemUser.id,
        username: systemUser.username,
        email: systemUser.email,
        role: systemUser.role,
        name: systemUser.name,
        phone: systemUser.phone,
        permissions: rolePermissions,
      };

      const token = Math.random().toString(36).substring(2);
      
      localStorage.setItem('authToken', token);
      localStorage.setItem('userData', JSON.stringify(user));
      
      setAuthState({
        user,
        isAuthenticated: true,
        loading: false
      });
      
      return true;
    } catch (error) {
      console.error('Error during login:', error);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    
    setAuthState({
      user: null,
      isAuthenticated: false,
      loading: false
    });
  };

  const hasPermission = (permission: string): boolean => {
    if (!authState.user) return false;
    return authState.user.permissions.includes(permission as any);
  };

  return (
    <AuthContext.Provider value={{ ...authState, login, logout, hasPermission }}>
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