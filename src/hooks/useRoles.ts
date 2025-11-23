import { useState, useEffect } from 'react';
import type { CustomRole, Permission } from '../types';
import { ROLES } from '../data/roles';

const API_URL = 'http://localhost:3001';

export const useRoles = () => {
  const [customRoles, setCustomRoles] = useState<CustomRole[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCustomRoles();
  }, []);

  const fetchCustomRoles = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/customRoles`);
      if (!response.ok) throw new Error('Error al cargar roles');
      const data = await response.json();
      setCustomRoles(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
      console.error('Error fetching custom roles:', err);
    } finally {
      setLoading(false);
    }
  };

  const getAllRoles = (): CustomRole[] => {
    const predefinedRoles: CustomRole[] = Object.values(ROLES).map(role => ({
      ...role,
      isCustom: false,
    }));
    return [...predefinedRoles, ...customRoles];
  };

  const createRole = async (roleData: {
    name: string;
    displayName: string;
    description: string;
    permissions: Permission[];
  }): Promise<CustomRole> => {
    try {
      const newRole: CustomRole = {
        ...roleData,
        name: roleData.name.toLowerCase().replace(/\s+/g, '_') as any,
        isCustom: true,
        createdAt: new Date().toISOString(),
      };

      const response = await fetch(`${API_URL}/customRoles`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newRole),
      });

      if (!response.ok) throw new Error('Error al crear rol');
      
      const createdRole = await response.json();
      setCustomRoles(prev => [...prev, createdRole]);
      return createdRole;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Error al crear rol');
    }
  };

  const updateRole = async (
    id: string,
    roleData: Partial<CustomRole>
  ): Promise<CustomRole> => {
    try {
      const updatedData = {
        ...roleData,
        updatedAt: new Date().toISOString(),
      };

      const response = await fetch(`${API_URL}/customRoles/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData),
      });

      if (!response.ok) throw new Error('Error al actualizar rol');
      
      const updatedRole = await response.json();
      setCustomRoles(prev => prev.map(r => r.id === id ? updatedRole : r));
      return updatedRole;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Error al actualizar rol');
    }
  };

  const deleteRole = async (id: string): Promise<void> => {
    try {
      const response = await fetch(`${API_URL}/customRoles/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Error al eliminar rol');
      
      setCustomRoles(prev => prev.filter(r => r.id !== id));
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Error al eliminar rol');
    }
  };

  return {
    customRoles,
    allRoles: getAllRoles(),
    loading,
    error,
    createRole,
    updateRole,
    deleteRole,
    refreshRoles: fetchCustomRoles,
  };
};