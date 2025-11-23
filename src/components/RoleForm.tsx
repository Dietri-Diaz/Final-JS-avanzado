import React, { useState } from 'react';
import type { CustomRole, Permission } from '../types';
import { PERMISSION_MODULES } from '../data/permissionModules';
import { PERMISSION_LABELS } from '../data/roles';

interface RoleFormProps {
  role?: CustomRole;
  onSubmit: (roleData: {
    name: string;
    displayName: string;
    description: string;
    permissions: Permission[];
  }) => void;
  onCancel: () => void;
  isEditing?: boolean;
}

export const RoleForm: React.FC<RoleFormProps> = ({
  role,
  onSubmit,
  onCancel,
  isEditing = false,
}) => {
  const [formData, setFormData] = useState({
    name: role?.name || '',
    displayName: role?.displayName || '',
    description: role?.description || '',
    permissions: role?.permissions || [] as Permission[],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const togglePermission = (permission: Permission) => {
    setFormData(prev => {
      const permissions = prev.permissions.includes(permission)
        ? prev.permissions.filter(p => p !== permission)
        : [...prev.permissions, permission];
      return { ...prev, permissions };
    });
  };

  const toggleModule = (modulePermissions: Permission[]) => {
    const allSelected = modulePermissions.every(p => formData.permissions.includes(p));
    
    setFormData(prev => {
      if (allSelected) {
        return {
          ...prev,
          permissions: prev.permissions.filter(p => !modulePermissions.includes(p))
        };
      } else {
        const newPermissions = [...prev.permissions];
        modulePermissions.forEach(p => {
          if (!newPermissions.includes(p)) {
            newPermissions.push(p);
          }
        });
        return { ...prev, permissions: newPermissions };
      }
    });
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.displayName.trim()) {
      newErrors.displayName = 'El nombre del rol es requerido';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'La descripción es requerida';
    }

    if (formData.permissions.length === 0) {
      newErrors.permissions = 'Debe seleccionar al menos un permiso';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    onSubmit({
      name: formData.displayName.toLowerCase().replace(/\s+/g, '_'),
      displayName: formData.displayName,
      description: formData.description,
      permissions: formData.permissions,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Información básica */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            <i className="bx bx-rename mr-1 text-primary-600"></i>
            Nombre del Rol *
          </label>
          <input
            type="text"
            name="displayName"
            value={formData.displayName}
            onChange={handleChange}
            disabled={isEditing && !role?.isCustom}
            className={`input ${errors.displayName ? 'input-error' : ''} ${
              isEditing && !role?.isCustom ? 'bg-slate-100 cursor-not-allowed' : ''
            }`}
            placeholder="Ej: Asistente, Supervisor, etc."
          />
          {errors.displayName && (
            <p className="text-secondary-600 text-xs mt-1 flex items-center">
              <i className="bx bx-error-circle mr-1"></i>
              {errors.displayName}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            <i className="bx bx-detail mr-1 text-primary-600"></i>
            Descripción *
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={3}
            className={`input ${errors.description ? 'input-error' : ''}`}
            placeholder="Describe las responsabilidades de este rol..."
          />
          {errors.description && (
            <p className="text-secondary-600 text-xs mt-1 flex items-center">
              <i className="bx bx-error-circle mr-1"></i>
              {errors.description}
            </p>
          )}
        </div>
      </div>

      {/* Permisos por módulo */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-slate-700 flex items-center">
            <i className="bx bx-lock-open mr-1 text-primary-600"></i>
            Permisos del Rol *
          </h3>
          <span className="badge badge-primary">
            {formData.permissions.length} permisos seleccionados
          </span>
        </div>
        {errors.permissions && (
          <p className="text-secondary-600 text-xs mb-2 flex items-center">
            <i className="bx bx-error-circle mr-1"></i>
            {errors.permissions}
          </p>
        )}

        <div className="space-y-3 max-h-96 overflow-y-auto border border-slate-200 rounded-lg p-4 bg-slate-50">
          {PERMISSION_MODULES.map(module => {
            const modulePerms = module.permissions as Permission[];
            const selectedCount = modulePerms.filter(p => formData.permissions.includes(p)).length;
            const allSelected = selectedCount === modulePerms.length;
            const someSelected = selectedCount > 0 && selectedCount < modulePerms.length;

            return (
              <div key={module.id} className="card bg-white border-l-4 border-primary-400">
                <div className="p-4">
                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      checked={allSelected}
                      ref={input => {
                        if (input) input.indeterminate = someSelected;
                      }}
                      onChange={() => toggleModule(modulePerms)}
                      className="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500 border-slate-300 rounded cursor-pointer"
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <i className={`${module.icon} text-primary-600 text-xl`}></i>
                        <span className="font-semibold text-slate-800">{module.displayName}</span>
                        <span className="badge badge-primary">
                          {selectedCount}/{modulePerms.length}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mb-3">{module.description}</p>
                      
                      <div className="grid grid-cols-1 gap-2 ml-6 pl-3 border-l-2 border-slate-200">
                        {modulePerms.map(permission => (
                          <label key={permission} className="flex items-center space-x-2 text-sm cursor-pointer hover:text-primary-600 transition-colors">
                            <input
                              type="checkbox"
                              checked={formData.permissions.includes(permission)}
                              onChange={() => togglePermission(permission)}
                              className="h-3 w-3 text-primary-600 focus:ring-primary-500 border-slate-300 rounded"
                            />
                            <span className="text-slate-700">{PERMISSION_LABELS[permission]}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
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
          <i className="bx bx-save mr-1"></i>
          {isEditing ? 'Actualizar Rol' : 'Crear Rol'}
        </button>
      </div>
    </form>
  );
};