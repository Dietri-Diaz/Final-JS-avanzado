import { useState, useEffect } from 'react';
import type { Book, Loan, User } from '../types';

const API_URL = 'http://localhost:3001';

export const useLibrary = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loans, setLoans] = useState<Loan[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [booksRes, usersRes, loansRes] = await Promise.all([
          fetch(`${API_URL}/books`),
          fetch(`${API_URL}/users`),
          fetch(`${API_URL}/loans`)
        ]);

        const booksData = await booksRes.json();
        const usersData = await usersRes.json();
        const loansData = await loansRes.json();

        setBooks(booksData);
        setUsers(usersData);
        setLoans(loansData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Book operations
  const addBook = async (book: Omit<Book, 'id'>) => {
    const response = await fetch(`${API_URL}/books`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...book, id: Date.now().toString() })
    });
    const newBook = await response.json();
    setBooks(prev => [...prev, newBook]);
    return newBook;
  };

  const updateBook = async (id: string, book: Partial<Book>) => {
    const response = await fetch(`${API_URL}/books/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(book)
    });
    const updatedBook = await response.json();
    setBooks(prev => prev.map(b => b.id === id ? updatedBook : b));
    return updatedBook;
  };

  const deleteBook = async (id: string) => {
    await fetch(`${API_URL}/books/${id}`, { method: 'DELETE' });
    setBooks(prev => prev.filter(b => b.id !== id));
  };

  // Loan operations
  const createLoan = async (bookId: string, userId: string) => {
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);

    const newLoan: Omit<Loan, 'id'> = {
      bookId,
      userId,
      loanDate: new Date().toISOString().split('T')[0],
      dueDate: dueDate.toISOString().split('T')[0],
      returned: false
    };

    const response = await fetch(`${API_URL}/loans`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...newLoan, id: Date.now().toString() })
    });

    const loan = await response.json();
    setLoans(prev => [...prev, loan]);
    
    // Update book availability
    await updateBook(bookId, { available: false });
    
    return loan;
  };

  return {
    books,
    users,
    loans,
    loading,
    addBook,
    updateBook,
    deleteBook,
    createLoan
  };
};