import React, { useState, useEffect } from 'react';
import type { SystemUser, RoleType } from '../types';
import { ROLES, PERMISSION_LABELS } from '../data/roles';
import { useRoles } from '../hooks/useRoles';

interface UserFormProps {
  user?: SystemUser;
  onSubmit: (userData: Omit<SystemUser, 'id' | 'createdAt' | 'lastLogin'>) => void;
  onCancel: () => void;
  isEditing?: boolean;
}

export const UserForm: React.FC<UserFormProps> = ({
  user,
  onSubmit,
  onCancel,
  isEditing = false,
}) => {
  const { allRoles, loading: loadingRoles } = useRoles();
  
  const [formData, setFormData] = useState({
    username: user?.username || '',
    email: user?.email || '',
    password: '',
    confirmPassword: '',
    name: user?.name || '',
    phone: user?.phone || '',
    role: user?.role || 'reader' as RoleType,
    status: user?.status || 'active' as 'active' | 'inactive',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPermissions, setShowPermissions] = useState(false);

  const selectedRole = allRoles.find(r => r.name === formData.role) || ROLES.reader;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.username.trim()) {
      newErrors.username = 'El nombre de usuario es requerido';
    } else if (formData.username.length < 3) {
      newErrors.username = 'El nombre de usuario debe tener al menos 3 caracteres';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El correo electrónico es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Correo electrónico inválido';
    }

    if (!isEditing) {
      if (!formData.password) {
        newErrors.password = 'La contraseña es requerida';
      } else if (formData.password.length < 6) {
        newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
      }

      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Las contraseñas no coinciden';
      }
    } else if (formData.password) {
      if (formData.password.length < 6) {
        newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
      }
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Las contraseñas no coinciden';
      }
    }

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre completo es requerido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const userData: Omit<SystemUser, 'id' | 'createdAt' | 'lastLogin'> = {
      username: formData.username,
      email: formData.email,
      name: formData.name,
      phone: formData.phone || undefined,
      role: formData.role,
      status: formData.status,
    };

    if (formData.password) {
      userData.password = formData.password;
    }

    onSubmit(userData);
  };

  if (loadingRoles) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-4 border-primary-200 border-t-primary-600"></div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3 pb-4 border-b border-slate-200">
        <div className="icon-circle icon-circle-primary">
          <i className={`bx ${isEditing ? 'bx-edit' : 'bx-user-plus'}`}></i>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-slate-800">
            {isEditing ? 'Editar Usuario' : 'Crear Nuevo Usuario'}
          </h3>
          <p className="text-sm text-slate-600">
            {isEditing ? 'Actualiza la información del usuario' : 'Complete los datos del nuevo usuario'}
          </p>
        </div>
      </div>

      {/* Información básica */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            <i className="bx bx-user mr-1 text-primary-600"></i>
            Nombre de Usuario *
          </label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            disabled={isEditing}
            className={`input ${errors.username ? 'input-error' : ''} ${
              isEditing ? 'bg-slate-100 cursor-not-allowed' : ''
            }`}
            placeholder="usuario123"
          />
          {errors.username && (
            <p className="text-secondary-600 text-xs mt-1 flex items-center">
              <i className="bx bx-error-circle mr-1"></i>
              {errors.username}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            <i className="bx bx-envelope mr-1 text-primary-600"></i>
            Correo Electrónico *
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`input ${errors.email ? 'input-error' : ''}`}
            placeholder="usuario@ejemplo.com"
          />
          {errors.email && (
            <p className="text-secondary-600 text-xs mt-1 flex items-center">
              <i className="bx bx-error-circle mr-1"></i>
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            <i className="bx bx-id-card mr-1 text-primary-600"></i>
            Nombre Completo *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`input ${errors.name ? 'input-error' : ''}`}
            placeholder="Juan Pérez"
          />
          {errors.name && (
            <p className="text-secondary-600 text-xs mt-1 flex items-center">
              <i className="bx bx-error-circle mr-1"></i>
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            <i className="bx bx-phone mr-1 text-primary-600"></i>
            Teléfono
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="input"
            placeholder="+51 999 999 999"
          />
        </div>
      </div>

      {/* Contraseña */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            <i className="bx bx-lock mr-1 text-primary-600"></i>
            {isEditing ? 'Nueva Contraseña (dejar vacío para no cambiar)' : 'Contraseña *'}
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className={`input ${errors.password ? 'input-error' : ''}`}
            placeholder="••••••••"
          />
          {errors.password && (
            <p className="text-secondary-600 text-xs mt-1 flex items-center">
              <i className="bx bx-error-circle mr-1"></i>
              {errors.password}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            <i className="bx bx-lock-alt mr-1 text-primary-600"></i>
            Confirmar Contraseña {!isEditing && '*'}
          </label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            className={`input ${errors.confirmPassword ? 'input-error' : ''}`}
            placeholder="••••••••"
          />
          {errors.confirmPassword && (
            <p className="text-secondary-600 text-xs mt-1 flex items-center">
              <i className="bx bx-error-circle mr-1"></i>
              {errors.confirmPassword}
            </p>
          )}
        </div>
      </div>

      {/* Rol y Estado */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            <i className="bx bx-shield mr-1 text-primary-600"></i>
            Rol *
          </label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="select"
          >
            {/* Roles del sistema */}
            <optgroup label="Roles del Sistema">
              {Object.values(ROLES).map(role => (
                <option key={role.name} value={role.name}>
                  {role.displayName}
                </option>
              ))}
            </optgroup>
            
            {/* Roles personalizados */}
            {allRoles.filter(r => r.isCustom).length > 0 && (
       <optgroup label="Roles Personalizados">
                {allRoles.filter(r => r.isCustom).map(role => (
                  <option key={role.name} value={role.name}>
                    {role.displayName}
                  </option>
                ))}
              </optgroup>
            )}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            <i className="bx bx-check-circle mr-1 text-primary-600"></i>
            Estado *
          </label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="select"
          >
      <option value="active">Activo</option>
<option value="inactive">Inactivo</option>
          </select>
        </div>
      </div>

      {/* Información del rol */}
      <div className="card bg-gradient-to-br from-primary-50 to-blue-50 border border-primary-200">
        <div className="p-5">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <i className={`bx ${selectedRole.isCustom ? 'bxs-user-badge' : 'bxs-lock-alt'} text-primary-600 text-xl`}></i>
                <h4 className="font-semibold text-slate-800">{selectedRole.displayName}</h4>
                {selectedRole.isCustom && (
                  <span className="badge badge-secondary">
                    Personalizado
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-700 mb-3">{selectedRole.description}</p>
              <div className="flex items-center text-sm text-slate-600">
                <i className="bx bx-shield-quarter text-primary-600 mr-1"></i>
                <span className="font-medium">{selectedRole.permissions.length} permisos asignados</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowPermissions(!showPermissions)}
              className="btn-outline text-xs py-1.5 px-3"
            >
              <i className={`bx ${showPermissions ? 'bx-chevron-up' : 'bx-chevron-down'} mr-1`}></i>
              {showPermissions ? 'Ocultar' : 'Ver'} permisos
            </button>
          </div>

          {showPermissions && (
            <div className="mt-4 pt-4 border-t border-primary-200 animate-slide-in">
              <h5 className="text-sm font-semibold text-slate-800 mb-3 flex items-center">
                <i className="bx bx-list-check text-primary-600 mr-1"></i>
                Permisos incluidos
              </h5>
              <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
                {selectedRole.permissions.map(permission => (
                  <div key={permission} className="flex items-center space-x-2 text-sm text-slate-700 bg-white rounded-lg px-3 py-2">
                    <i className="bx bx-check-circle text-emerald-500"></i>
                    <span>{PERMISSION_LABELS[permission]}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Botones */}
      <div className="flex justify-end space-x-3 pt-4 border-t border-slate-200">
        <button
          type="button"
          onClick={onCancel}
          className="btn-ghost"
        >
          <i className="bx bx-x mr-1"></i>
          Cancelar
        </button>
        <button
          type="submit"
          className="btn-primary"
        >
          <i className={`bx ${isEditing ? 'bx-save' : 'bx-user-plus'} mr-1`}></i>
          {isEditing ? 'Actualizar Usuario' : 'Crear Usuario'}
        </button>
      </div>
    </form>
  );
};