import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { BookOpen, Lock, User, AlertCircle, Sparkles } from 'lucide-react';
import Aurora from '../components/aurora';

export const LoginPage: React.FC = () => {
  const { login, loading } = useAuth();
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!credentials.username || !credentials.password) {
      setError('Por favor completa todos los campos');
      return;
    }

    const success = await login(credentials);
    if (!success) {
      setError('Usuario o contraseña incorrectos');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Usuarios de prueba para facilitar el login
  const fillTestCredentials = (username: string) => {
    setCredentials({
      username,
      password: '123456'
    });
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden">
      {/* Aurora Background - Tonos Azules */}
      <Aurora
        colorStops={["#1e3a8a", "#3b82f6", "#60a5fa"]}
        blend={0.6}
        amplitude={1.2}
        speed={0.4}
      />

      {/* Elementos decorativos adicionales */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Contenedor principal */}
      <div className="max-w-md w-full relative z-10">
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-blue-200/30">
          {/* Header mejorado - Azul de marca */}
          <div className="relative bg-gradient-to-r from-blue-700 to-blue-500 p-8 text-center overflow-hidden">
            <div className="absolute inset-0 bg-grid-white/10"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-center mb-4">
                <div className="bg-white/25 backdrop-blur-sm p-3 rounded-2xl shadow-lg">
                  <BookOpen className="w-10 h-10 text-white" />
                </div>
              </div>
              <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">
                Biblioteca Central
              </h1>
              <p className="text-blue-50 text-sm font-medium">
                Sistema de Gestión Bibliotecaria
              </p>
              <div className="flex items-center justify-center mt-3 gap-1">
                <Sparkles className="w-4 h-4 text-blue-200" />
                <span className="text-xs text-blue-100">Acceso seguro</span>
              </div>
            </div>
          </div>

          {/* Login Form mejorado */}
          <form onSubmit={handleSubmit} className="p-8">
            {/* Error message mejorado */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg flex items-start gap-3 animate-fade-in">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-red-800 text-sm font-medium">Error de autenticación</p>
                  <p className="text-red-600 text-xs mt-1">{error}</p>
                </div>
              </div>
            )}

            {/* Campo Usuario mejorado */}
            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Usuario
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="w-5 h-5 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
                </div>
                <input
                  type="text"
                  name="username"
                  value={credentials.username}
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 bg-gray-50 focus:bg-white"
                  placeholder="Ingresa tu usuario"
                  required
                />
              </div>
            </div>

            {/* Campo Contraseña mejorado */}
            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Contraseña
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="w-5 h-5 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
                </div>
                <input
                  type="password"
                  name="password"
                  value={credentials.password}
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 bg-gray-50 focus:bg-white"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {/* Botón mejorado - Azul de marca */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white py-4 px-6 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 group"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                  <span>Iniciando sesión...</span>
                </>
              ) : (
                <>
                  <span>Iniciar Sesión</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </>
              )}
            </button>

            {/* Usuarios de prueba mejorado - Con tonos azules */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-xs text-gray-500 text-center mb-3 font-medium">
                Usuarios de prueba:
              </p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { name: 'Admin', user: 'admin', color: 'from-blue-600 to-blue-500' },
                  { name: 'María', user: 'maria', color: 'from-blue-500 to-cyan-500' },
                  { name: 'Carlos', user: 'carlos', color: 'from-cyan-500 to-blue-400' }
                ].map((test) => (
                  <button
                    key={test.user}
                    type="button"
                    onClick={() => fillTestCredentials(test.user)}
                    className={`text-xs bg-gradient-to-r ${test.color} text-white py-2.5 px-3 rounded-lg hover:shadow-md transform hover:scale-105 transition-all duration-200 font-medium`}
                  >
                    {test.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="mt-6 text-center">
              <p className="text-xs text-gray-400">
                ¿Olvidaste tu contraseña?{' '}
                <a href="#" className="text-blue-600 hover:text-blue-700 font-semibold hover:underline">
                  Recuperar acceso
                </a>
              </p>
            </div>
          </form>
        </div>

        {/* Texto inferior */}
        <p className="text-center text-white/90 text-sm mt-6 font-medium drop-shadow-lg">
          © 2024 Biblioteca Central • Todos los derechos reservados
        </p>
      </div>
    </div>
  );
};