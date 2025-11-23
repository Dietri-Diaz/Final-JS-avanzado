import React from 'react';
import { useLoans } from '../hooks/useLoans';
import { useAuth } from '../contexts/AuthContext';

export const ReaderLoansPage: React.FC = () => {
  const { user } = useAuth();
  const { books, loading, requestLoan, getUserLoans } = useLoans();

  const userLoans = getUserLoans(user?.id || '');

  const handleRequestLoan = async (bookId: string) => {
    if (!user) return;
    
    try {
      await requestLoan(bookId, user.id);
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Error al solicitar préstamo');
    }
  };

  if (loading) {
    return <div className="text-center py-8">Cargando...</div>;
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Mis Préstamos</h1>
        <p className="text-gray-600">Gestiona tus préstamos de libros</p>
      </div>

      {/* Préstamos Activos del Usuario */}
      <div className="bg-white rounded-lg shadow-md mb-6">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold">Mis Préstamos Activos</h3>
        </div>
        <div className="p-6">
          {userLoans.filter(loan => loan.status === 'active').length === 0 ? (
            <p className="text-gray-500 text-center py-4">No tienes préstamos activos</p>
          ) : (
            <div className="space-y-4">
              {userLoans
                .filter(loan => loan.status === 'active')
                .map(loan => (
                  <div key={loan.id} className="p-4 border border-gray-200 rounded-lg">
                    <h4 className="font-semibold text-lg">{loan.bookTitle}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2 text-sm text-gray-600">
                      <p>Fecha de préstamo: {loan.loanDate}</p>
                      <p>Fecha de devolución: {loan.dueDate}</p>
                      <p>Bibliotecario: {loan.librarianName}</p>
                      <p>Renovaciones: {loan.renewals}/2</p>
                    </div>
                  </div>
                ))
              }
            </div>
          )}
        </div>
      </div>

      {/* Libros Disponibles para Solicitar */}
      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold">Libros Disponibles</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {books
              .filter(book => book.available)
              .map(book => (
                <div key={book.id} className="border border-gray-200 rounded-lg p-4">
                  <h4 className="font-semibold mb-2">{book.title}</h4>
                  <p className="text-sm text-gray-600 mb-2">Autor: {book.author}</p>
                  <p className="text-sm text-gray-600 mb-2">Género: {book.genre}</p>
                  <p className="text-sm text-gray-600 mb-4">Año: {book.year}</p>
                  <button
                    onClick={() => handleRequestLoan(book.id)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors"
                  >
                    Solicitar Préstamo
                  </button>
                </div>
              ))
            }
          </div>
          
          {books.filter(book => book.available).length === 0 && (
            <p className="text-gray-500 text-center py-4">No hay libros disponibles</p>
          )}
        </div>
      </div>
    </div>
  );
};