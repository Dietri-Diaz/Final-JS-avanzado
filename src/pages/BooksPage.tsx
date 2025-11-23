import React, { useState } from 'react';
import { BookForm } from '../components/BookForm';
import { useLibrary } from '../hooks/useLibrary';
import type { Book } from '../types';

export const BooksPage: React.FC = () => {
  const { books, loading, addBook, updateBook, deleteBook } = useLibrary();
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleAddBook = async (bookData: Omit<Book, 'id'>) => {
    await addBook(bookData);
    setShowForm(false);
  };

  const handleEditBook = async (bookData: Omit<Book, 'id'>) => {
    if (editingBook) {
      await updateBook(editingBook.id, bookData);
      setEditingBook(null);
    }
  };

  const handleDeleteBook = async (id: string) => {
    if (window.confirm('¿Estás seguro de eliminar este libro?')) {
      await deleteBook(id);
    }
  };

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.genre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando libros...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 p-3 rounded-xl">
              <i className='bx bxs-book text-3xl text-blue-600'></i>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Gestión de Libros</h1>
              <p className="text-gray-500 text-sm mt-1">
                {books.length} {books.length === 1 ? 'libro registrado' : 'libros registrados'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center gap-2 justify-center"
          >
            <i className='bx bx-plus text-xl'></i>
            Agregar Libro
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-xl shadow-md p-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Buscar por título, autor o género..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200"
          />
          <i className='bx bx-search text-xl text-gray-400 absolute left-4 top-1/2 -translate-y-1/2'></i>
        </div>
      </div>

      {/* Forms */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-blue-100">
          <BookForm
            onSubmit={handleAddBook}
            type="create"
            onCancel={() => setShowForm(false)}
          />
        </div>
      )}

      {editingBook && (
        <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-blue-100">
          <BookForm
            onSubmit={handleEditBook}
            type="edit"
            initialData={editingBook}
            onCancel={() => setEditingBook(null)}
          />
        </div>
      )}

      {/* Books Grid */}
      {filteredBooks.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5">
          {filteredBooks.map(book => (
            <div
              key={book.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 group flex flex-col max-w-sm mx-auto w-full"
            >
              {/* Card Header */}
              <div className="bg-gradient-to-r from-blue-500 to-blue-400 p-5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12"></div>
                <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/10 rounded-full -ml-10 -mb-10"></div>
                <div className="relative">
                  <div className="flex items-start justify-between mb-2">
                    <div className="bg-white/20 backdrop-blur-sm p-2 rounded-lg">
                      <i className='bx bxs-book-open text-xl text-white'></i>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                      book.available 
                        ? 'bg-green-400 text-green-900' 
                        : 'bg-red-400 text-red-900'
                    }`}>
                      {book.available ? 'Disponible' : 'Prestado'}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-white line-clamp-2 min-h-[3rem]">
                    {book.title}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 space-y-2.5 flex-grow">
                <div className="flex items-center gap-2 text-gray-700">
                  <i className='bx bxs-user text-base text-blue-500 flex-shrink-0'></i>
                  <span className="text-sm font-medium truncate">{book.author}</span>
                </div>

                <div className="flex items-center gap-2 text-gray-600">
                  <i className='bx bx-barcode text-base text-blue-500 flex-shrink-0'></i>
                  <span className="text-xs truncate">{book.isbn}</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="flex items-center gap-1.5 text-gray-600">
                    <i className='bx bx-calendar text-base text-blue-500 flex-shrink-0'></i>
                    <span className="text-xs">{book.year}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-600">
                    <i className='bx bx-copy text-base text-blue-500 flex-shrink-0'></i>
                    <span className="text-xs">{book.copies} copias</span>
                  </div>
                </div>

                <div className="pt-1">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                    <i className='bx bx-purchase-tag text-xs'></i>
                    {book.genre}
                  </span>
                </div>

                {book.description && (
                  <p className="text-xs text-gray-500 line-clamp-2 pt-2 border-t border-gray-100">
                    {book.description}
                  </p>
                )}
              </div>

              {/* Card Footer */}
              <div className="px-4 pb-4 flex gap-2">
                <button
                  onClick={() => setEditingBook(book)}
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-all duration-200 font-medium flex items-center justify-center gap-1.5 text-sm group-hover:shadow-md"
                >
                  <i className='bx bx-edit text-base'></i>
                  Editar
                </button>
                <button
                  onClick={() => handleDeleteBook(book.id)}
                  className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition-all duration-200 font-medium flex items-center justify-center gap-1.5 text-sm group-hover:shadow-md"
                >
                  <i className='bx bx-trash text-base'></i>
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-md p-12 text-center">
          <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className='bx bxs-book-open text-5xl text-gray-400'></i>
          </div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            {searchTerm ? 'No se encontraron libros' : 'No hay libros registrados'}
          </h3>
          <p className="text-gray-500 mb-6">
            {searchTerm 
              ? 'Intenta con otros términos de búsqueda' 
              : 'Comienza agregando tu primer libro a la biblioteca'}
          </p>
          {!searchTerm && (
            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all duration-200 inline-flex items-center gap-2"
            >
              <i className='bx bx-plus text-xl'></i>
              Agregar Primer Libro
            </button>
          )}
        </div>
      )}
    </div>
  );
};