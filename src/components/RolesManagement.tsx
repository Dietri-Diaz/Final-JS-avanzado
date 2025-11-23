import React, { useState } from 'react';
import { useRoles } from '../hooks/useRoles';
import { useNotification } from '../contexts/NotificationContext';
import { Modal } from './Modal';
import { ConfirmDialog } from './ConfirmDialog';
import { RoleForm } from './RoleForm';
import type { CustomRole, Permission } from '../types';
import { PERMISSION_LABELS } from '../data/roles';

export const RolesManagement: React.FC = () => {
  const { allRoles, loading, createRole, updateRole, deleteRole } = useRoles();
  const { success, error: showError } = useNotification();

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingRole, setEditingRole] = useState<CustomRole | null>(null);
  const [deletingRole, setDeletingRole] = useState<CustomRole | null>(null);
  const [expandedRole, setExpandedRole] = useState<string | null>(null);

  const handleCreateRole = async (roleData: {
    name: string;
    displayName: string;
    description: string;
    permissions: Permission[];
  }) => {
    try {
      await createRole(roleData);
      success('Rol creado exitosamente');
      setShowCreateModal(false);
    } catch (err) {
      showError(err instanceof Error ? err.message : 'Error al crear rol');
    }
  };

  const handleUpdateRole = async (roleData: {
    name: string;
    displayName: string;
    description: string;
    permissions: Permission[];
  }) => {
    if (!editingRole?.id) return;
    
    try {
      await updateRole(editingRole.id, roleData);
      success('Rol actualizado exitosamente');
      setEditingRole(null);
    } catch (err) {
      showError(err instanceof Error ? err.message : 'Error al actualizar rol');
    }
  };

  const handleDeleteRole = async () => {
    if (!deletingRole?.id) return;
    
    try {
      await deleteRole(deletingRole.id);
      success('Rol eliminado exitosamente');
      setDeletingRole(null);
    } catch (err) {
      showError(err instanceof Error ? err.message : 'Error al eliminar rol');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-200 border-t-primary-600"></div>
      </div>
    );
  }

  const customRoles = allRoles.filter(r => r.isCustom);
  const systemRoles = allRoles.filter(r => !r.isCustom);

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Gestión de Roles</h2>
          <p className="text-slate-600 text-sm mt-1">Configura roles y sus permisos</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn-primary"
        >
          <i className="bx bx-plus text-lg mr-1"></i>
          <span>Nuevo Rol</span>
        </button>
      </div>

      {/* Roles del Sistema */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center">
          <i className="bx bxs-lock-alt text-primary-600 mr-2"></i>
          Roles del Sistema
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {systemRoles.map(role => (
            <div key={role.name} className="card group">
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="icon-circle icon-circle-primary group-hover:scale-110 transition-transform duration-300">
                      <i className="bx bxs-lock-alt"></i>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-800">{role.displayName}</h4>
                      <span className="badge badge-primary mt-1">
                        Sistema
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-slate-600 mb-4">{role.description}</p>
                
                <button
                  onClick={() => setExpandedRole(expandedRole === role.name ? null : role.name)}
                  className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center"
                >
                  <i className={`bx ${expandedRole === role.name ? 'bx-chevron-up' : 'bx-chevron-down'} mr-1`}></i>
                  {expandedRole === role.name ? 'Ocultar' : 'Ver'} permisos ({role.permissions.length})
                </button>

                {expandedRole === role.name && (
                  <div className="mt-4 pt-4 border-t border-slate-200 animate-slide-in">
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {role.permissions.map(permission => (
                        <div key={permission} className="flex items-center space-x-2 text-sm text-slate-600">
                          <i className="bx bx-check-circle text-emerald-500"></i>
                          <span>{PERMISSION_LABELS[permission]}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Roles Personalizados */}
      <div>
        <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center">
          <i className="bx bxs-user-badge text-secondary-600 mr-2"></i>
          Roles Personalizados
        </h3>
        {customRoles.length === 0 ? (
          <div className="card p-12 text-center">
            <div className="icon-circle icon-circle-secondary mx-auto mb-4">
              <i className="bx bx-info-circle text-2xl"></i>
            </div>
            <p className="text-slate-600 mb-4">No hay roles personalizados creados</p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="btn-outline"
            >
              <i className="bx bx-plus mr-1"></i>
              Crear primer rol personalizado
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {customRoles.map(role => (
              <div key={role.name} className="card group border-l-4 border-secondary-500">
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="icon-circle icon-circle-secondary group-hover:scale-110 transition-transform duration-300">
                        <i className="bx bxs-user-badge"></i>
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-800">{role.displayName}</h4>
                        <span className="badge badge-secondary mt-1">
                          Personalizado
                        </span>
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      <button
                        onClick={() => setEditingRole(role)}
                        className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                        title="Editar"
                      >
                        <i className="bx bx-edit text-lg"></i>
                      </button>
                      <button
                        onClick={() => setDeletingRole(role)}
                        className="p-2 text-secondary-600 hover:bg-secondary-50 rounded-lg transition-colors"
                        title="Eliminar"
                      >
                        <i className="bx bx-trash text-lg"></i>
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 mb-4">{role.description}</p>
                  
                  <button
                    onClick={() => setExpandedRole(expandedRole === role.name ? null : role.name)}
                    className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center"
                  >
                    <i className={`bx ${expandedRole === role.name ? 'bx-chevron-up' : 'bx-chevron-down'} mr-1`}></i>
                    {expandedRole === role.name ? 'Ocultar' : 'Ver'} permisos ({role.permissions.length})
                  </button>

                  {expandedRole === role.name && (
                    <div className="mt-4 pt-4 border-t border-slate-200 animate-slide-in">
                      <div className="space-y-2 max-h-40 overflow-y-auto">
                        {role.permissions.map(permission => (
                          <div key={permission} className="flex items-center space-x-2 text-sm text-slate-600">
                            <i className="bx bx-check-circle text-emerald-500"></i>
                            <span>{PERMISSION_LABELS[permission]}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal Crear Rol */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Crear Nuevo Rol"
        size="lg"
      >
        <RoleForm
          onSubmit={handleCreateRole}
          onCancel={() => setShowCreateModal(false)}
        />
      </Modal>

      {/* Modal Editar Rol */}
      <Modal
        isOpen={!!editingRole}
        onClose={() => setEditingRole(null)}
        title="Editar Rol"
        size="lg"
      >
        {editingRole && (
          <RoleForm
            role={editingRole}
            onSubmit={handleUpdateRole}
            onCancel={() => setEditingRole(null)}
            isEditing
          />
        )}
      </Modal>

      {/* Dialog Confirmar Eliminación */}
      <ConfirmDialog
        isOpen={!!deletingRole}
        onClose={() => setDeletingRole(null)}
        onConfirm={handleDeleteRole}
        title="Eliminar Rol"
        message={`¿Estás seguro de eliminar el rol "${deletingRole?.displayName}"? Los usuarios con este rol quedarán sin acceso hasta que se les asigne otro rol.`}
        confirmText="Eliminar"
        type="danger"
      />
    </div>
  );
};