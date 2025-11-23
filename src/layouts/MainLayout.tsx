import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import {
  HiHome,
  HiBookOpen,
  HiArrowsRightLeft,
  HiUsers,
  HiUserGroup,
  HiChartBar,
  HiCog,
  HiUser,
  HiBell,
} from 'react-icons/hi2';
import { HiLibrary, HiLogout, HiMenu, HiX } from 'react-icons/hi';

export const MainLayout: React.FC = () => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();

  const isActive = (path: string) => {
    return location.pathname === path 
      ? 'bg-blue-700 text-white shadow-lg' 
      : 'text-gray-300 hover:bg-blue-700 hover:text-white';
  };

  // Menú basado en roles
  const getMenuItems = () => {
    const items = [];

    // Dashboard - todos
    items.push({
      path: '/',
      label: 'Inicio',
      icon: HiHome,
      roles: ['admin', 'librarian', 'reader'],
    });

    // Libros - todos
    items.push({
      path: '/books',
      label: 'Libros',
      icon: HiBookOpen,
      roles: ['admin', 'librarian', 'reader'],
    });

    // Préstamos - todos (pero diferente vista)
    items.push({
      path: '/loans',
      label: user?.role === 'reader' ? 'Mis Préstamos' : 'Préstamos',
      icon: HiArrowsRightLeft,
      roles: ['admin', 'librarian', 'reader'],
    });

// Lectores - admin y bibliotecario
if (user?.role === 'admin' || user?.role === 'librarian') {
  items.push({
    path: '/readers',  // CAMBIAR de '/users' a '/readers'
    label: 'Lectores',
    icon: HiUsers,
    roles: ['admin', 'librarian'],
  });
}

    // Usuarios del sistema - solo admin
    if (user?.role === 'admin') {
      items.push({
        path: '/system-users',
        label: 'Usuarios del Sistema',
        icon: HiUserGroup,
        roles: ['admin'],
      });
    }

    // Reportes - admin y bibliotecario
    if (user?.role === 'admin' || user?.role === 'librarian') {
      items.push({
        path: '/reports',
        label: 'Reportes',
        icon: HiChartBar,
        roles: ['admin', 'librarian'],
      });
    }

    // Configuración - solo admin
    if (user?.role === 'admin') {
      items.push({
        path: '/settings',
        label: 'Configuración',
        icon: HiCog,
        roles: ['admin'],
      });
    }

    return items.filter(item => item.roles.includes(user?.role || 'reader'));
  };

  const menuItems = getMenuItems();

  const getRoleBadge = (role: string) => {
    const roleConfig = {
      admin: { 
        color: 'bg-purple-500 text-white', 
        label: 'Administrador'
      },
      librarian: { 
        color: 'bg-yellow-500 text-white', 
        label: 'Bibliotecario'
      },
      reader: { 
        color: 'bg-indigo-500 text-white', 
        label: 'Lector'
      }
    };
    
    const config = roleConfig[role as keyof typeof roleConfig] || roleConfig.reader;
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        {config.label}
      </span>
    );
  };

  const handleLogout = () => {
    logout();
  };

  const getPageTitle = () => {
    const currentItem = menuItems.find(item => item.path === location.pathname);
    return currentItem?.label || 'Dashboard';
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar para desktop */}
      <div className="hidden lg:flex lg:flex-shrink-0">
        <div className="flex flex-col w-64 bg-blue-800 shadow-xl">
          {/* Logo */}
          <div className="flex items-center justify-center h-20 bg-blue-900 border-b border-blue-700">
            <div className="flex items-center space-x-3">
              <HiLibrary className="w-8 h-8 text-white" />
              <div>
                <h1 className="text-white text-xl font-bold">Biblioteca</h1>
                <p className="text-blue-200 text-xs">Sistema de Gestión</p>
              </div>
            </div>
          </div>
          
          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {menuItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center px-4 py-3 rounded-lg transition-all duration-200 ${isActive(item.path)}`}
                >
                  <IconComponent className="w-5 h-5 mr-3" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* User info footer */}
          <div className="p-4 bg-blue-900 border-t border-blue-700">
            <div className="flex items-center mb-3">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                  <HiUser className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="ml-3 flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate">{user?.name}</p>
                <p className="text-xs text-blue-200 truncate">{user?.email}</p>
                <div className="mt-1">
                  {getRoleBadge(user?.role || 'reader')}
                </div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors"
            >
              <HiLogout className="w-4 h-4 mr-2" />
              Cerrar Sesión
            </button>
          </div>
        </div>
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 lg:hidden bg-gray-900 bg-opacity-50"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Mobile sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-blue-800 transform transition-transform duration-300 ease-in-out lg:hidden ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex items-center justify-between h-20 px-4 bg-blue-900 border-b border-blue-700">
          <div className="flex items-center space-x-3">
            <HiLibrary className="w-8 h-8 text-white" />
            <h1 className="text-white text-xl font-bold">Biblioteca</h1>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="text-blue-200 hover:text-white"
          >
            <HiX className="w-6 h-6" />
          </button>
        </div>
        
        <nav className="px-4 py-6 space-y-2 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 200px)' }}>
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center px-4 py-3 rounded-lg transition-all duration-200 ${isActive(item.path)}`}
              >
                <IconComponent className="w-5 h-5 mr-3" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 bg-blue-900 border-t border-blue-700">
          <div className="flex items-center mb-3">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <HiUser className="w-4 h-4 text-white" />
            </div>
            <div className="ml-3 flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">{user?.name}</p>
              {getRoleBadge(user?.role || 'reader')}
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors"
          >
            <HiLogout className="w-4 h-4 mr-2" />
            Salir
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Top header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden text-gray-500 hover:text-gray-700"
              >
                <HiMenu className="w-6 h-6" />
              </button>
              <div className="ml-4 lg:ml-6">
                <h2 className="text-xl font-semibold text-gray-800">{getPageTitle()}</h2>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-500 hover:text-gray-700">
                <HiBell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  3
                </span>
              </button>

              <div className="hidden sm:flex items-center space-x-3">
                <div className="text-right">
                  <p className="font-medium text-gray-800">{user?.name}</p>
                  <p className="text-sm text-gray-600">{user?.email}</p>
                </div>
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <HiUser className="w-4 h-4 text-white" />
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors"
              >
                <HiLogout className="w-4 h-4" />
                <span className="hidden sm:inline">Salir</span>
              </button>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto bg-gray-50 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};