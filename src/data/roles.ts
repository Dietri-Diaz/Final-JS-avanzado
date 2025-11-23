import type { Role, Permission, RoleType, CustomRole } from '../types';

export const ROLES: Record<string, Role> = {
  admin: {
    name: 'admin',
    displayName: 'Administrador',
    description: 'Acceso completo a todas las funcionalidades del sistema',
    permissions: [
      'view_dashboard',
      'view_books',
      'create_books',
      'edit_books',
      'delete_books',
      'view_loans',
      'create_loans',
      'manage_loans',
      'view_users',
      'create_users',
      'edit_users',
      'delete_users',
      'view_reports',
      'manage_settings',
    ] as Permission[],
  },
  librarian: {
    name: 'librarian',
    displayName: 'Bibliotecario',
    description: 'Puede gestionar libros y préstamos',
    permissions: [
      'view_dashboard',
      'view_books',
      'create_books',
      'edit_books',
      'view_loans',
      'create_loans',
      'manage_loans',
      'view_users',
      'view_reports',
    ] as Permission[],
  },
  reader: {
    name: 'reader',
    displayName: 'Lector',
    description: 'Puede ver sus préstamos y el catálogo de libros',
    permissions: [
      'view_dashboard',
      'view_books',
      'view_my_loans',
    ] as Permission[],
  },
};

export const PERMISSION_LABELS: Record<Permission, string> = {
  view_dashboard: 'Ver Dashboard',
  view_books: 'Ver Libros',
  create_books: 'Crear Libros',
  edit_books: 'Editar Libros',
  delete_books: 'Eliminar Libros',
  view_loans: 'Ver Préstamos',
  create_loans: 'Crear Préstamos',
  manage_loans: 'Gestionar Préstamos',
  view_users: 'Ver Usuarios',
  create_users: 'Crear Usuarios',
  edit_users: 'Editar Usuarios',
  delete_users: 'Eliminar Usuarios',
  view_reports: 'Ver Reportes',
  manage_settings: 'Gestionar Configuración',
  view_my_loans: 'Ver Mis Préstamos',
};

// Función para obtener todos los roles (sistema + personalizados)
export const getAllRolesWithCustom = async (): Promise<CustomRole[]> => {
  try {
    // Roles del sistema
    const systemRoles: CustomRole[] = Object.values(ROLES).map(role => ({
      ...role,
      isCustom: false,
    }));

    // Roles personalizados
    const response = await fetch('http://localhost:3001/customRoles');
    const customRoles: CustomRole[] = await response.json();

    return [...systemRoles, ...customRoles];
  } catch (error) {
    console.error('Error loading roles:', error);
    // Si falla, devolver solo los roles del sistema
    return Object.values(ROLES).map(role => ({
      ...role,
      isCustom: false,
    }));
  }
};

// Función para obtener rol dinámicamente (incluye personalizados)
export const getRolePermissions = async (roleName: RoleType | string): Promise<Permission[]> => {
  // Si es un rol del sistema, devolverlo directamente
  if (ROLES[roleName]) {
    return ROLES[roleName].permissions;
  }

  // Si no, buscar en roles personalizados
  try {
    const response = await fetch('http://localhost:3001/customRoles');
    const customRoles = await response.json();
    const customRole = customRoles.find((r: any) => r.name === roleName);
    return customRole?.permissions || [];
  } catch (error) {
    console.error('Error loading custom role permissions:', error);
    return [];
  }
};

export const hasPermission = (userPermissions: Permission[], required: Permission): boolean => {
  return userPermissions.includes(required);
};

export const hasAnyPermission = (userPermissions: Permission[], required: Permission[]): boolean => {
  return required.some(permission => userPermissions.includes(permission));
};

export const hasAllPermissions = (userPermissions: Permission[], required: Permission[]): boolean => {
  return required.every(permission => userPermissions.includes(permission));
};