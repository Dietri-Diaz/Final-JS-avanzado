import { useState, useEffect } from 'react';

const API_URL = 'http://localhost:3001';

interface DashboardStats {
  // Estadísticas generales
  totalBooks: number;
  totalUsers: number;
  totalLoans: number;
  activeLoans: number;
  overdueLoans: number;
  availableBooks: number;

  // Estadísticas por mes
  loansPerMonth: { month: string; loans: number }[];
  
  // Top libros
  topBooks: { title: string; loans: number }[];
  
  // Estadísticas de usuarios
  usersByType: { type: string; count: number }[];
  
  // Estado de préstamos
  loansByStatus: { status: string; count: number }[];
  
  // Libros por género
  booksByGenre: { genre: string; count: number }[];
}

export const useDashboardStats = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalBooks: 0,
    totalUsers: 0,
    totalLoans: 0,
    activeLoans: 0,
    overdueLoans: 0,
    availableBooks: 0,
    loansPerMonth: [],
    topBooks: [],
    usersByType: [],
    loansByStatus: [],
    booksByGenre: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);

      // Fetch data en paralelo
      const [booksRes, usersRes, loansRes] = await Promise.all([
        fetch(`${API_URL}/books`),
        fetch(`${API_URL}/users`),
        fetch(`${API_URL}/loans`),
      ]);

      const books = await booksRes.json();
      const users = await usersRes.json();
      const loans = await loansRes.json();

      // Calcular estadísticas generales
      const totalBooks = books.length;
      const availableBooks = books.filter((b: any) => b.available).length;
      const totalUsers = users.length;
      const totalLoans = loans.length;
      const activeLoans = loans.filter((l: any) => l.status === 'active').length;
      
      // Préstamos vencidos (comparar con fecha actual)
      const today = new Date();
      const overdueLoans = loans.filter((l: any) => {
        if (l.status !== 'active') return false;
        const dueDate = new Date(l.dueDate);
        return dueDate < today;
      }).length;

      // Préstamos por mes (últimos 6 meses)
      const loansPerMonth = calculateLoansPerMonth(loans);

      // Top 5 libros más prestados
      const topBooks = calculateTopBooks(loans, books);

      // Usuarios por tipo de membresía
      const usersByType = calculateUsersByType(users);

      // Préstamos por estado
      const loansByStatus = calculateLoansByStatus(loans);

      // Libros por género
      const booksByGenre = calculateBooksByGenre(books);

      setStats({
        totalBooks,
        totalUsers,
        totalLoans,
        activeLoans,
        overdueLoans,
        availableBooks,
        loansPerMonth,
        topBooks,
        usersByType,
        loansByStatus,
        booksByGenre,
      });

      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar estadísticas');
      console.error('Error fetching dashboard stats:', err);
    } finally {
      setLoading(false);
    }
  };

  return { stats, loading, error, refreshStats: fetchStats };
};

// Funciones auxiliares
function calculateLoansPerMonth(loans: any[]) {
  const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const today = new Date();
  const result = [];

  for (let i = 5; i >= 0; i--) {
    const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
    const monthName = months[date.getMonth()];
    const year = date.getFullYear();
    
    const loansInMonth = loans.filter((l: any) => {
      const loanDate = new Date(l.loanDate);
      return loanDate.getMonth() === date.getMonth() && 
             loanDate.getFullYear() === date.getFullYear();
    }).length;

    result.push({
      month: `${monthName} ${year}`,
      loans: loansInMonth,
    });
  }

  return result;
}

function calculateTopBooks(loans: any[], books: any[]) {
  const bookLoanCount: { [key: string]: { title: string; count: number } } = {};

  loans.forEach((loan: any) => {
    if (!bookLoanCount[loan.bookId]) {
      const book = books.find((b: any) => b.id === loan.bookId);
      bookLoanCount[loan.bookId] = {
        title: book?.title || 'Desconocido',
        count: 0,
      };
    }
    bookLoanCount[loan.bookId].count++;
  });

  return Object.values(bookLoanCount)
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)
    .map(item => ({ title: item.title, loans: item.count }));
}

function calculateUsersByType(users: any[]) {
  const types: { [key: string]: number } = {
    student: 0,
    teacher: 0,
    external: 0,
  };

  users.forEach((user: any) => {
    if (types[user.membershipType] !== undefined) {
      types[user.membershipType]++;
    }
  });

  return [
    { type: 'Estudiantes', count: types.student },
    { type: 'Profesores', count: types.teacher },
    { type: 'Externos', count: types.external },
  ];
}

function calculateLoansByStatus(loans: any[]) {
  const statuses: { [key: string]: number } = {
    active: 0,
    returned: 0,
    overdue: 0,
  };

  const today = new Date();

  loans.forEach((loan: any) => {
    if (loan.status === 'returned') {
      statuses.returned++;
    } else if (loan.status === 'active') {
      const dueDate = new Date(loan.dueDate);
      if (dueDate < today) {
        statuses.overdue++;
      } else {
        statuses.active++;
      }
    }
  });

  return [
    { status: 'Activos', count: statuses.active },
    { status: 'Devueltos', count: statuses.returned },
    { status: 'Vencidos', count: statuses.overdue },
  ];
}

function calculateBooksByGenre(books: any[]) {
  const genres: { [key: string]: number } = {};

  books.forEach((book: any) => {
    const genre = book.genre || 'Sin clasificar';
    genres[genre] = (genres[genre] || 0) + 1;
  });

  return Object.entries(genres)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 6)
    .map(([genre, count]) => ({ genre, count }));
}