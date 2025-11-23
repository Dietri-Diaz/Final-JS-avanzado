export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  year: number;
  genre: string;
  available: boolean;
  copies: number;
  description?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  membershipId: string;
  membershipType: 'student' | 'teacher' | 'external';
  membershipExpiry: string;
  status: 'active' | 'suspended';
  createdAt: string;
}

export interface Loan {
  id: string;
  bookId: string;
  bookTitle: string;
  userId: string;
  userName: string;
  librarianId: string;
  librarianName: string;
  loanDate: string;
  dueDate: string;
  returnDate?: string;
  status: 'active' | 'returned' | 'overdue';
  renewals: number;
  fineAmount: number;
}

// Sistema de permisos
export type Permission = 
  | 'view_dashboard'
  | 'view_books'
  | 'create_books'
  | 'edit_books'
  | 'delete_books'
  | 'view_loans'
  | 'create_loans'
  | 'manage_loans'
  | 'view_users'
  | 'create_users'
  | 'edit_users'
  | 'delete_users'
  | 'view_reports'
  | 'manage_settings'
  | 'view_my_loans';

export type RoleType = 'admin' | 'librarian' | 'reader';

export interface Role {
  name: RoleType;
  displayName: string;
  permissions: Permission[];
  description: string;
}

export interface SystemUser {
  id: string;
  username: string;
  email: string;
  password?: string; // Solo para crear/editar
  role: RoleType;
  name: string;
  phone?: string;
  status: 'active' | 'inactive';
  createdAt: string;
  lastLogin?: string;
}

export interface AuthUser {
  id: string;
  username: string;
  email: string;
  role: RoleType;
  name: string;
  phone?: string;
  permissions: Permission[];
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  loading: boolean;
}

export type FormType = 'create' | 'edit';

// Tipos para notificaciones
export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export interface Notification {
  id: string;
  type: NotificationType;
  message: string;
  duration?: number;
}// Agregar al final del archivo

export interface CustomRole extends Role {
  id?: string;
  isCustom: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface PermissionModule {
  id: string;
  name: string;
  displayName: string;
  description: string;
  icon: string;
  permissions: Permission[];
}