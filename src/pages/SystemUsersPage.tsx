import React, { useState } from 'react';
import { useSystemUsers } from '../hooks/useSystemUsers';
import { useNotification } from '../contexts/NotificationContext';
import { Modal } from '../components/Modal';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { UserForm } from '../components/UserForm';
import { RolesManagement } from '../components/RolesManagement';
import { ROLES } from '../data/roles';
import type { SystemUser } from '../types';

export const SystemUsersPage: React.FC = () => {
  const { systemUsers, loading, createUser, updateUser, deleteUser, toggleUserStatus } = useSystemUsers();
  const { success, error: showError } = useNotification();

  const [activeTab, setActiveTab] = useState<'users' | 'roles'>('users');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingUser, setEditingUser] = useState<SystemUser | null>(null);
  const [deletingUser, setDeletingUser] = useState<SystemUser | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  // Filtrar usuarios
  const filteredUsers = systemUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleCreateUser = async (userData: Omit<SystemUser, 'id' | 'createdAt' | 'lastLogin'>) => {
    try {
      await createUser(userData);
      success('Usuario creado exitosamente');
      setShowCreateModal(false);
      setEditingUser(null); // ✅ Limpiar estado de edición
    } catch (err) {
      showError(err instanceof Error ? err.message : 'Error al crear usuario');
    }
  };

  const handleUpdateUser = async (userData: Omit<SystemUser, 'id' | 'createdAt' | 'lastLogin'>) => {
    if (!editingUser) return;
    
    try {
      await updateUser(editingUser.id, userData);
      success('Usuario actualizado exitosamente');
      setEditingUser(null);
      setShowCreateModal(false); // ✅ Limpiar estado de creación
    } catch (err) {
      showError(err instanceof Error ? err.message : 'Error al actualizar usuario');
    }
  };

  const handleDeleteUser = async () => {
    if (!deletingUser) return;
    
    try {
      await deleteUser(deletingUser.id);
      success('Usuario eliminado exitosamente');
      setDeletingUser(null);
    } catch (err) {
      showError(err instanceof Error ? err.message : 'Error al eliminar usuario');
    }
  };

  const handleToggleStatus = async (user: SystemUser) => {
    try {
      await toggleUserStatus(user.id);
      const newStatus = user.status === 'active' ? 'inactivo' : 'activo';
      success(`Usuario marcado como ${newStatus}`);
    } catch (err) {
      showError(err instanceof Error ? err.message : 'Error al cambiar estado');
    }
  };

  // ✅ Función para abrir modal de creación
  const handleOpenCreateModal = () => {
    setEditingUser(null); // Limpiar cualquier usuario en edición
    setShowCreateModal(true);
  };

  // ✅ Función para cerrar modal de creación
  const handleCloseCreateModal = () => {
    setShowCreateModal(false);
    setEditingUser(null); // Limpiar estado
  };

  // ✅ Función para abrir modal de edición
  const handleOpenEditModal = (user: SystemUser) => {
    setShowCreateModal(false); // Cerrar modal de creación si está abierto
    setEditingUser(user);
  };

  // ✅ Función para cerrar modal de edición
  const handleCloseEditModal = () => {
    setEditingUser(null);
    setShowCreateModal(false); // Limpiar estado
  };

  // Estadísticas
  const stats = {
    total: systemUsers.length,
    active: systemUsers.filter(u => u.status === 'active').length,
    admins: systemUsers.filter(u => u.role === 'admin').length,
    librarians: systemUsers.filter(u => u.role === 'librarian').length,
    readers: systemUsers.filter(u => u.role === 'reader').length,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-200 border-t-blue-600"></div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center">
            <i className="bx bxs-user-account text-blue-600 mr-2"></i>
            Gestión de Usuarios y Roles
          </h1>
          <p className="text-slate-600 mt-1">Administra usuarios, roles y permisos del sistema</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <div className="border-b border-slate-200">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('users')}
              className={`tab ${activeTab === 'users' ? 'tab-active' : 'tab-inactive'}`}
            >
              <div className="flex items-center space-x-2">
                <i className="bx bxs-user text-lg"></i>
                <span>Usuarios del Sistema</span>
                <span className={`badge ${activeTab === 'users' ? 'badge-primary' : 'bg-slate-200 text-slate-600'}`}>
                  {systemUsers.length}
                </span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('roles')}
              className={`tab ${activeTab === 'roles' ? 'tab-active' : 'tab-inactive'}`}
            >
              <div className="flex items-center space-x-2">
                <i className="bx bxs-lock-alt text-lg"></i>
                <span>Gestionar Roles</span>
              </div>
            </button>
          </nav>
        </div>
      </div>

      {/* Contenido según tab activo */}
      {activeTab === 'users' ? (
        <div className="animate-fade-in">
          {/* Header de usuarios */}
          <div className="flex justify-end mb-4">
            <button
              onClick={handleOpenCreateModal}
              className="btn-primary"
            >
              <i className="bx bx-plus text-lg mr-1"></i>
              <span>Nuevo Usuario</span>
            </button>
          </div>

          {/* Estadísticas */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            <div className="card-gradient border-l-4 border-blue-600 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-slate-600">Total</h4>
                  <p className="text-2xl font-bold text-slate-800 mt-1">{stats.total}</p>
                </div>
                <div className="icon-circle icon-circle-primary">
                  <i className="bx bx-user"></i>
                </div>
              </div>
            </div>
            <div className="card-gradient border-l-4 border-emerald-600 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-slate-600">Activos</h4>
                  <p className="text-2xl font-bold text-slate-800 mt-1">{stats.active}</p>
                </div>
                <div className="icon-circle bg-emerald-100 text-emerald-600">
                  <i className="bx bx-check-circle"></i>
                </div>
              </div>
            </div>
            <div className="card-gradient border-l-4 border-red-600 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-slate-600">Admins</h4>
                  <p className="text-2xl font-bold text-slate-800 mt-1">{stats.admins}</p>
                </div>
                <div className="icon-circle icon-circle-secondary">
                  <i className="bx bx-shield"></i>
                </div>
              </div>
            </div>
            <div className="card-gradient border-l-4 border-amber-600 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-slate-600">Bibliotecarios</h4>
                  <p className="text-2xl font-bold text-slate-800 mt-1">{stats.librarians}</p>
                </div>
                <div className="icon-circle bg-amber-100 text-amber-600">
                  <i className="bx bx-book"></i>
                </div>
              </div>
            </div>
            <div className="card-gradient border-l-4 border-indigo-600 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-slate-600">Lectores</h4>
                  <p className="text-2xl font-bold text-slate-800 mt-1">{stats.readers}</p>
                </div>
                <div className="icon-circle bg-indigo-100 text-indigo-600">
                  <i className="bx bx-book-reader"></i>
                </div>
              </div>
            </div>
          </div>

          {/* Filtros */}
          <div className="card p-4 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  <i className="bx bx-search-alt mr-1 text-blue-600"></i>
                  Buscar
                </label>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Nombre, usuario o email..."
                  className="input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  <i className="bx bxs-user-badge mr-1 text-blue-600"></i>
                  Rol
                </label>
                <select
                  value={filterRole}
                  onChange={(e) => setFilterRole(e.target.value)}
                  className="select"
                >
                  <option value="all">Todos los roles</option>
                  {Object.values(ROLES).map(role => (
                    <option key={role.name} value={role.name}>
                      {role.displayName}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  <i className="bx bx-check-circle mr-1 text-blue-600"></i>
                  Estado
                </label>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="select"
                >
                  <option value="all">Todos</option>
                  <option value="active">Activos</option>
                  <option value="inactive">Inactivos</option>
                </select>
              </div>
            </div>
          </div>

          {/* Tabla de usuarios */}
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-slate-50 to-slate-100">
                  <tr>
                    <th className="table-header">ID</th>
                    <th className="table-header">Nombres</th>
                    <th className="table-header">Correo</th>
                    <th className="table-header">Rol</th>
                    <th className="table-header text-center">Acciones</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {filteredUsers.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center">
                        <div className="icon-circle icon-circle-primary mx-auto mb-3">
                          <i className="bx bx-search-alt text-2xl"></i>
                        </div>
                        <p className="text-slate-600">No se encontraron usuarios</p>
                      </td>
                    </tr>
                  ) : (
                    filteredUsers.map(user => (
                      <tr key={user.id} className="table-row">
                        <td className="table-cell">
                          <span className="font-mono text-xs bg-slate-100 px-2 py-1 rounded">
                            {user.id}
                          </span>
                        </td>
                        <td className="table-cell">
                          <div className="flex items-center space-x-3">
                            <div className="icon-circle icon-circle-primary text-sm">
                              {user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                            </div>
                            <div>
                              <div className="font-medium text-slate-900">
                                {user.name}
                              </div>
                              <div className="text-xs text-slate-500">
                                @{user.username}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="table-cell">
                          <div className="text-sm text-slate-900">{user.email}</div>
                          {user.phone && (
                            <div className="text-xs text-slate-500">{user.phone}</div>
                          )}
                        </td>
                        <td className="table-cell">
                          <span className={`badge ${
                            user.role === 'admin' 
                              ? 'badge-secondary'
                              : user.role === 'librarian'
                              ? 'badge-warning'
                              : 'bg-indigo-100 text-indigo-800'
                          }`}>
                            <i className={`bx ${
                              user.role === 'admin' ? 'bx-shield' :
                              user.role === 'librarian' ? 'bx-book' :
                              'bx-user'
                            } mr-1`}></i>
                            {ROLES[user.role]?.displayName || user.role}
                          </span>
                        </td>
                        <td className="table-cell">
                          <div className="flex justify-center space-x-2">
                            <button
                              onClick={() => handleOpenEditModal(user)}
                              className="btn-primary py-1.5 px-3 text-xs"
                              title="Modificar"
                            >
                              <i className="bx bx-edit mr-1"></i> Modificar
                            </button>
                            <button
                              onClick={() => setDeletingUser(user)}
                              className="btn-secondary py-1.5 px-3 text-xs"
                              title="Eliminar"
                            >
                              <i className="bx bx-trash mr-1"></i> Eliminar
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="animate-fade-in">
          <RolesManagement />
        </div>
      )}

      {/* Modal Crear Usuario - Solo se abre si showCreateModal es true Y editingUser es null */}
      <Modal
        isOpen={showCreateModal && !editingUser}
        onClose={handleCloseCreateModal}
        title="Crear Nuevo Usuario"
        size="lg"
      >
        <UserForm
          onSubmit={handleCreateUser}
          onCancel={handleCloseCreateModal}
        />
      </Modal>

      {/* Modal Editar Usuario - Solo se abre si editingUser existe */}
      <Modal
        isOpen={!!editingUser}
        onClose={handleCloseEditModal}
        title="Modificar Usuario"
        size="lg"
      >
        {editingUser && (
          <UserForm
            user={editingUser}
            onSubmit={handleUpdateUser}
            onCancel={handleCloseEditModal}
            isEditing
          />
        )}
      </Modal>

      {/* Dialog Confirmar Eliminación */}
      <ConfirmDialog
        isOpen={!!deletingUser}
        onClose={() => setDeletingUser(null)}
        onConfirm={handleDeleteUser}
        title="Eliminar Usuario"
        message={`¿Estás seguro de eliminar al usuario "${deletingUser?.name}"? Esta acción no se puede deshacer.`}
        confirmText="Eliminar"
        type="danger"
      />
    </div>
  );
};