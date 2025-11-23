import type { PermissionModule, Permission } from '../types';

export const PERMISSION_MODULES: PermissionModule[] = [
  {
    id: 'dashboard',
    name: 'Dashboard',
    displayName: 'Dashboard',
    description: 'Vista principal del sistema',
    icon: 'bx bxs-dashboard',
    permissions: ['view_dashboard'],
  },
  {
    id: 'books',
    name: 'Gestión de Libros',
    displayName: 'Gestión de Libros',
    description: 'Administración del catálogo de libros',
    icon: 'bx bxs-book',
    permissions: ['view_books', 'create_books', 'edit_books', 'delete_books'],
  },
  {
    id: 'loans',
    name: 'Gestión de Préstamos',
    displayName: 'Gestión de Préstamos',
    description: 'Administración de préstamos y devoluciones',
    icon: 'bx bx-transfer',
    permissions: ['view_loans', 'create_loans', 'manage_loans', 'view_my_loans'],
  },
  {
    id: 'users',
    name: 'Gestión de Lectores',
    displayName: 'Gestión de Lectores',
    description: 'Administración de usuarios lectores',
    icon: 'bx bxs-user-detail',
    permissions: ['view_users'],
  },
  {
    id: 'system_users',
    name: 'Usuarios del Sistema',
    displayName: 'Usuarios del Sistema',
    description: 'Administración de usuarios y roles del sistema',
    icon: 'bx bxs-lock-alt',
    permissions: ['create_users', 'edit_users', 'delete_users'],
  },
  {
    id: 'reports',
    name: 'Reportes',
    displayName: 'Reportes',
    description: 'Visualización de reportes y estadísticas',
    icon: 'bx bxs-bar-chart-alt-2',
    permissions: ['view_reports'],
  },
  {
    id: 'settings',
    name: 'Configuración',
    displayName: 'Configuración',
    description: 'Configuración general del sistema',
    icon: 'bx bxs-cog',
    permissions: ['manage_settings'],
  },
];

export const getAllPermissions = (): Permission[] => {
  const allPermissions: Permission[] = [];
  PERMISSION_MODULES.forEach(module => {
    module.permissions.forEach(permission => {
      if (!allPermissions.includes(permission as Permission)) {
        allPermissions.push(permission as Permission);
      }
    });
  });
  return allPermissions;
};