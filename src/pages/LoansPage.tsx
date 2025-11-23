import React, { useState } from 'react';
import { useLoans } from '../hooks/useLoans';
import { useAuth } from '../contexts/AuthContext';
import { HiPlus, HiCheck, HiBookOpen  } from 'react-icons/hi2'; // Todos de hi2
import { HiRefresh } from 'react-icons/hi';

export const LoansPage: React.FC = () => {
  const { user } = useAuth();
  const { 
    loans, 
    books, 
    users, 
    loading, 
    createLoan, 
    returnLoan, 
    renewLoan 
  } = useLoans();
  
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedBook, setSelectedBook] = useState('');
  const [selectedUser, setSelectedUser] = useState('');

  // Solo bibliotecarios y admin pueden acceder
  if (user?.role === 'reader') {
    return (
      <div className="text-center py-8">
        <div className="text-6xl mb-4">🚫</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Acceso Denegado</h2>
        <p className="text-gray-600">No tienes permisos para acceder a esta sección.</p>
      </div>
    );
  }

  const handleCreateLoan = async () => {
    if (!selectedBook || !selectedUser) {
      alert('Por favor selecciona un libro y un usuario');
      return;
    }

    try {
      await createLoan(selectedBook, selectedUser, user!.id, user!.name);
      setShowCreateForm(false);
      setSelectedBook('');
      setSelectedUser('');
      alert('Préstamo creado exitosamente');
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Error al crear préstamo');
    }
  };

  const handleReturnLoan = async (loanId: string) => {
    if (window.confirm('¿Estás seguro de marcar este préstamo como devuelto?')) {
      await returnLoan(loanId);
      alert('Libro devuelto exitosamente');
    }
  };

  const handleRenewLoan = async (loanId: string) => {
    if (window.confirm('¿Renovar préstamo por 2 semanas más?')) {
      await renewLoan(loanId);
      alert('Préstamo renovado exitosamente');
    }
  };

  const activeLoans = loans.filter(loan => loan.status === 'active');
  const returnedLoans = loans.filter(loan => loan.status === 'returned');

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p className="text-gray-600 mt-2">Cargando préstamos...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Gestión de Préstamos</h1>
          <p className="text-gray-600">Administra los préstamos de la biblioteca</p>
        </div>
        
        {/* CORRECCIÓN: Cambié 'roader' por 'reader' */}
        {user?.role !== 'reader' && (
          <button
            onClick={() => setShowCreateForm(true)}
            className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg transition-colors"
          >
            <HiPlus className="w-4 h-4" />
            <span>Nuevo Préstamo</span>
          </button>
        )}
      </div>

      {/* Formulario para crear préstamo */}
      {showCreateForm && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h3 className="text-lg font-semibold mb-4">Crear Nuevo Préstamo</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Seleccionar Libro
              </label>
              <select
                value={selectedBook}
                onChange={(e) => setSelectedBook(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Selecciona un libro</option>
                {books
                  .filter(book => book.available)
                  .map(book => (
                    <option key={book.id} value={book.id}>
                      {book.title} - {book.author} {!book.available && '(No disponible)'}
                    </option>
                  ))
                }
              </select>
              <p className="text-xs text-gray-500 mt-1">
                {books.filter(book => book.available).length} libros disponibles
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Seleccionar Usuario
              </label>
              <select
                value={selectedUser}
                onChange={(e) => setSelectedUser(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Selecciona un usuario</option>
                {users.map(user => (
                  <option key={user.id} value={user.id}>
                    {user.name} - {user.membershipType}
                  </option>
                ))}
              </select>
              <p className="text-xs text-gray-500 mt-1">
                {users.length} usuarios activos
              </p>
            </div>
          </div>

          <div className="flex space-x-3">
            <button
              onClick={handleCreateLoan}
              disabled={!selectedBook || !selectedUser}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-2 px-4 rounded-lg transition-colors"
            >
              Crear Préstamo
            </button>
            <button
              onClick={() => setShowCreateForm(false)}
              className="bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded-lg transition-colors"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Estadísticas rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <h4 className="font-semibold text-blue-800">Préstamos Activos</h4>
          <p className="text-2xl font-bold text-blue-600">{activeLoans.length}</p>
        </div>
        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <h4 className="font-semibold text-green-800">Devueltos</h4>
          <p className="text-2xl font-bold text-green-600">{returnedLoans.length}</p>
        </div>
        <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
          <h4 className="font-semibold text-yellow-800">Libros Disponibles</h4>
          <p className="text-2xl font-bold text-yellow-600">
            {books.filter(book => book.available).length}
          </p>
        </div>
      </div>

      {/* Préstamos Activos */}
      <div className="bg-white rounded-lg shadow-md mb-6">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold">Préstamos Activos ({activeLoans.length})</h3>
        </div>
        <div className="p-6">
          {activeLoans.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <HiBookOpen className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <p>No hay préstamos activos en este momento</p>
            </div>
          ) : (
            <div className="space-y-4">
              {activeLoans.map(loan => {
                const dueDate = new Date(loan.dueDate);
                const today = new Date();
                const isOverdue = dueDate < today;
                
                return (
                  <div 
                    key={loan.id} 
                    className={`flex items-center justify-between p-4 border rounded-lg ${
                      isOverdue ? 'border-red-200 bg-red-50' : 'border-gray-200'
                    }`}
                  >
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="font-semibold">{loan.bookTitle}</h4>
                        {isOverdue && (
                          <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">
                            Vencido
                          </span>
                        )}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 text-sm text-gray-600">
                        <p><span className="font-medium">Usuario:</span> {loan.userName}</p>
                        <p><span className="font-medium">Préstamo:</span> {loan.loanDate}</p>
                        <p><span className="font-medium">Devolución:</span> {loan.dueDate}</p>
                        <p><span className="font-medium">Renovaciones:</span> {loan.renewals}/2</p>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        <span className="font-medium">Bibliotecario:</span> {loan.librarianName}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleRenewLoan(loan.id)}
                        disabled={loan.renewals >= 2}
                        className="flex items-center space-x-1 bg-yellow-500 hover:bg-yellow-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-2 px-3 rounded-lg transition-colors"
                        title={loan.renewals >= 2 ? 'Límite de renovaciones alcanzado' : 'Renovar por 2 semanas más'}
                      >
                        <HiRefresh className="w-4 h-4" />
                        <span>Renovar</span>
                      </button>
                      <button
                        onClick={() => handleReturnLoan(loan.id)}
                        className="flex items-center space-x-1 bg-green-600 hover:bg-green-700 text-white py-2 px-3 rounded-lg transition-colors"
                      >
                        <HiCheck className="w-4 h-4" />
                        <span>Devolver</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Historial de Préstamos */}
      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold">Historial de Préstamos ({returnedLoans.length})</h3>
        </div>
        <div className="p-6">
          {returnedLoans.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>No hay historial de préstamos</p>
            </div>
          ) : (
            <div className="space-y-3">
              {returnedLoans.map(loan => (
                <div key={loan.id} className="p-4 border border-gray-200 rounded-lg">
                  <h4 className="font-semibold">{loan.bookTitle}</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 text-sm text-gray-600 mt-2">
                    <p><span className="font-medium">Usuario:</span> {loan.userName}</p>
                    <p><span className="font-medium">Devuelto:</span> {loan.returnDate}</p>
                    <p><span className="font-medium">Bibliotecario:</span> {loan.librarianName}</p>
                  </div>
                  {loan.fineAmount > 0 && (
                    <p className="text-sm text-red-600 mt-2">
                      <span className="font-medium">Multa aplicada:</span> ${loan.fineAmount}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};