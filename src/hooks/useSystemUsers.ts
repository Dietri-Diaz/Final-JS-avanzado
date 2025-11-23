import { useState, useEffect } from 'react';
import type { SystemUser } from '../types';

const API_URL = 'http://localhost:3001';

export const useSystemUsers = () => {
  const [systemUsers, setSystemUsers] = useState<SystemUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch usuarios del sistema
  useEffect(() => {
    fetchSystemUsers();
  }, []);

  const fetchSystemUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/systemUsers`);
      if (!response.ok) throw new Error('Error al cargar usuarios');
      const data = await response.json();
      setSystemUsers(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
      console.error('Error fetching system users:', err);
    } finally {
      setLoading(false);
    }
  };

  const createUser = async (userData: Omit<SystemUser, 'id' | 'createdAt' | 'lastLogin'>): Promise<SystemUser> => {
    try {
      const newUser: SystemUser = {
        ...userData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      };

      const response = await fetch(`${API_URL}/systemUsers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUser),
      });

      if (!response.ok) throw new Error('Error al crear usuario');
      
      const createdUser = await response.json();
      setSystemUsers(prev => [...prev, createdUser]);
      return createdUser;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Error al crear usuario');
    }
  };

  const updateUser = async (
    id: string, 
    userData: Partial<Omit<SystemUser, 'id' | 'createdAt'>>
  ): Promise<SystemUser> => {
    try {
      const response = await fetch(`${API_URL}/systemUsers/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });

      if (!response.ok) throw new Error('Error al actualizar usuario');
      
      const updatedUser = await response.json();
      setSystemUsers(prev => prev.map(u => u.id === id ? updatedUser : u));
      return updatedUser;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Error al actualizar usuario');
    }
  };

  const deleteUser = async (id: string): Promise<void> => {
    try {
      const response = await fetch(`${API_URL}/systemUsers/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Error al eliminar usuario');
      
      setSystemUsers(prev => prev.filter(u => u.id !== id));
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Error al eliminar usuario');
    }
  };

  const toggleUserStatus = async (id: string): Promise<SystemUser> => {
    const user = systemUsers.find(u => u.id === id);
    if (!user) throw new Error('Usuario no encontrado');

    const newStatus = user.status === 'active' ? 'inactive' : 'active';
    return updateUser(id, { status: newStatus });
  };

  return {
    systemUsers,
    loading,
    error,
    createUser,
    updateUser,
    deleteUser,
    toggleUserStatus,
    refreshUsers: fetchSystemUsers,
  };
};