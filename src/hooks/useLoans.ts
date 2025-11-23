import { useState, useEffect } from 'react';
import type { Book, Loan, User } from '../types';

const API_URL = 'http://localhost:3001';

export const useLoans = () => {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [books, setBooks] = useState<Book[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [loansRes, booksRes, usersRes] = await Promise.all([
          fetch(`${API_URL}/loans`),
          fetch(`${API_URL}/books`),
          fetch(`${API_URL}/users`)
        ]);

        const loansData = await loansRes.json();
        const booksData = await booksRes.json();
        const usersData = await usersRes.json();

        setLoans(loansData);
        setBooks(booksData);
        setUsers(usersData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Crear préstamo (solo bibliotecarios)
  const createLoan = async (bookId: string, userId: string, librarianId: string, librarianName: string) => {
    const book = books.find(b => b.id === bookId);
    const user = users.find(u => u.id === userId);

    if (!book || !user) {
      throw new Error('Libro o usuario no encontrado');
    }

    if (!book.available) {
      throw new Error('El libro no está disponible');
    }

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14); // 2 semanas

    const newLoan: Omit<Loan, 'id'> = {
      bookId,
      bookTitle: book.title,
      userId,
      userName: user.name,
      librarianId,
      librarianName,
      loanDate: new Date().toISOString().split('T')[0],
      dueDate: dueDate.toISOString().split('T')[0],
      status: 'active',
      renewals: 0,
      fineAmount: 0
    };

    const response = await fetch(`${API_URL}/loans`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...newLoan, id: Date.now().toString() })
    });

    const loan = await response.json();
    setLoans(prev => [...prev, loan]);
    
    // Actualizar disponibilidad del libro
    await fetch(`${API_URL}/books/${bookId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        available: false,
        copies: book.copies - 1
      })
    });

    return loan;
  };

  // Devolver libro (solo bibliotecarios)
  const returnLoan = async (loanId: string) => {
    const loan = loans.find(l => l.id === loanId);
    if (!loan) return;

    const book = books.find(b => b.id === loan.bookId);
    if (!book) return;

    const returnDate = new Date().toISOString().split('T')[0];
    
    // Calcular multa si hay retraso
    const dueDate = new Date(loan.dueDate);
    const returnDateTime = new Date(returnDate);
    const daysLate = Math.max(0, Math.floor((returnDateTime.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24)));
    const fineAmount = daysLate * 5; // $5 por día de retraso

    const updatedLoan = {
      ...loan,
      returnDate,
      status: 'returned',
      fineAmount
    };

    const response = await fetch(`${API_URL}/loans/${loanId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedLoan)
    });

    const returnedLoan = await response.json();
    setLoans(prev => prev.map(l => l.id === loanId ? returnedLoan : l));

    // Restaurar disponibilidad del libro
    await fetch(`${API_URL}/books/${loan.bookId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        available: true,
        copies: book.copies + 1
      })
    });

    return returnedLoan;
  };

  // Renovar préstamo (solo bibliotecarios)
  const renewLoan = async (loanId: string) => {
    const loan = loans.find(l => l.id === loanId);
    if (!loan || loan.renewals >= 2) return; // Máximo 2 renovaciones

    const newDueDate = new Date(loan.dueDate);
    newDueDate.setDate(newDueDate.getDate() + 14); // 2 semanas más

    const updatedLoan = {
      ...loan,
      dueDate: newDueDate.toISOString().split('T')[0],
      renewals: loan.renewals + 1
    };

    const response = await fetch(`${API_URL}/loans/${loanId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedLoan)
    });

    const renewedLoan = await response.json();
    setLoans(prev => prev.map(l => l.id === loanId ? renewedLoan : l));

    return renewedLoan;
  };

  // Solicitar préstamo (lectores)
  const requestLoan = async (bookId: string, userId: string) => {
    // En una app real, esto enviaría una notificación al bibliotecario
    // Por ahora, simulamos la solicitud
    const book = books.find(b => b.id === bookId);
    const user = users.find(u => u.id === userId);

    if (!book || !user) {
      throw new Error('Libro o usuario no encontrado');
    }

    if (!book.available) {
      throw new Error('El libro no está disponible');
    }

    // Simular solicitud (en una app real, esto crearía una solicitud pendiente)
    alert(`Solicitud de préstamo enviada para: "${book.title}". Un bibliotecario procesará tu solicitud.`);
    
    return { success: true, message: 'Solicitud enviada' };
  };

  // Obtener préstamos por usuario (para lectores)
  const getUserLoans = (userId: string) => {
    return loans.filter(loan => loan.userId === userId);
  };

  // Obtener préstamos activos por bibliotecario
  const getLibrarianLoans = (librarianId: string) => {
    return loans.filter(loan => loan.librarianId === librarianId);
  };

  return {
    loans,
    books: books.filter(book => book.copies > 0),
    users: users.filter(user => user.status === 'active'),
    loading,
    createLoan,
    returnLoan,
    renewLoan,
    requestLoan,
    getUserLoans,
    getLibrarianLoans
  };
};