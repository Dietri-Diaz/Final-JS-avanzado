import React from 'react';
import { useDashboardStats } from '../hooks/useDashboardStats';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import {
  BarChart,
  Bar as RechartsBar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend as RechartsLegend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

// Registrar componentes de Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

export const DashboardPage: React.FC = () => {
  const { stats, loading, error } = useDashboardStats();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-200 border-t-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card p-6 bg-red-50 border border-red-200">
        <div className="flex items-center space-x-3 text-red-600">
          <i className="bx bx-error-circle text-2xl"></i>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  // Colores corporativos
  const COLORS = {
    primary: '#2563eb',
    secondary: '#dc2626',
    success: '#10b981',
    warning: '#f59e0b',
    info: '#3b82f6',
    purple: '#8b5cf6',
  };

  const CHART_COLORS = [
    '#2563eb',
    '#dc2626',
    '#10b981',
    '#f59e0b',
    '#8b5cf6',
    '#06b6d4',
  ];

  // Datos para gráficos
  const loansChartData = {
    labels: stats.loansPerMonth.map(item => item.month),
    datasets: [
      {
        label: 'Préstamos',
        data: stats.loansPerMonth.map(item => item.loans),
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
        borderWidth: 2,
      },
    ],
  };

  const loansByStatusData = {
    labels: stats.loansByStatus.map(item => item.status),
    datasets: [
      {
        data: stats.loansByStatus.map(item => item.count),
        backgroundColor: [COLORS.success, COLORS.info, COLORS.secondary],
        borderWidth: 2,
        borderColor: '#ffffff',
      },
    ],
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800 flex items-center">
          <i className="bx bxs-dashboard text-blue-600 mr-3"></i>
          Dashboard
        </h1>
        <p className="text-slate-600 mt-1">Vista general del sistema de biblioteca</p>
      </div>

      {/* Estadísticas principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Libros */}
        <div className="card-gradient border-l-4 border-blue-600 p-6 group hover:shadow-xl transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 mb-1">Total Libros</p>
              <p className="text-3xl font-bold text-slate-800">{stats.totalBooks}</p>
              <p className="text-xs text-emerald-600 mt-1">
                <i className="bx bx-check-circle mr-1"></i>
                {stats.availableBooks} disponibles
              </p>
            </div>
            <div className="icon-circle icon-circle-primary text-2xl group-hover:scale-110 transition-transform">
              <i className="bx bxs-book"></i>
            </div>
          </div>
        </div>

        {/* Total Usuarios */}
        <div className="card-gradient border-l-4 border-purple-600 p-6 group hover:shadow-xl transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 mb-1">Total Lectores</p>
              <p className="text-3xl font-bold text-slate-800">{stats.totalUsers}</p>
              <p className="text-xs text-slate-500 mt-1">
                Usuarios registrados
              </p>
            </div>
            <div className="w-12 h-12 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
              <i className="bx bxs-user-detail"></i>
            </div>
          </div>
        </div>

        {/* Préstamos Activos */}
        <div className="card-gradient border-l-4 border-emerald-600 p-6 group hover:shadow-xl transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 mb-1">Préstamos Activos</p>
              <p className="text-3xl font-bold text-slate-800">{stats.activeLoans}</p>
              <p className="text-xs text-slate-500 mt-1">
                De {stats.totalLoans} totales
              </p>
            </div>
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
              <i className="bx bx-transfer"></i>
            </div>
          </div>
        </div>

        {/* Préstamos Vencidos */}
        <div className="card-gradient border-l-4 border-red-600 p-6 group hover:shadow-xl transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 mb-1">Préstamos Vencidos</p>
              <p className="text-3xl font-bold text-slate-800">{stats.overdueLoans}</p>
              <p className="text-xs text-red-600 mt-1">
                <i className="bx bx-error-circle mr-1"></i>
                Requieren atención
              </p>
            </div>
            <div className="icon-circle icon-circle-secondary text-2xl group-hover:scale-110 transition-transform">
              <i className="bx bxs-error"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Gráficos principales */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Préstamos por mes */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-800 flex items-center">
              <i className="bx bx-line-chart text-blue-600 mr-2"></i>
              Préstamos por Mes
            </h3>
          </div>
          <div className="h-64">
            <Line
              data={loansChartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    display: false,
                  },
                },
                scales: {
                  y: {
                    beginAtZero: true,
                    ticks: {
                      stepSize: 1,
                    },
                  },
                },
              }}
            />
          </div>
        </div>

        {/* Estado de préstamos */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-800 flex items-center">
              <i className="bx bx-pie-chart-alt text-blue-600 mr-2"></i>
              Estado de Préstamos
            </h3>
          </div>
          <div className="h-64 flex items-center justify-center">
            <Doughnut
              data={loansByStatusData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'bottom',
                  },
                },
              }}
            />
          </div>
        </div>
      </div>

      {/* Top libros y otros gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top 5 libros más prestados */}
        <div className="card p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
            <i className="bx bxs-trophy text-amber-500 mr-2"></i>
            Top 5 Libros Más Prestados
          </h3>
          <div className="space-y-3">
            {stats.topBooks.length === 0 ? (
              <p className="text-center text-slate-500 py-8">No hay datos disponibles</p>
            ) : (
              stats.topBooks.map((book, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                    index === 0 ? 'bg-amber-500' :
                    index === 1 ? 'bg-slate-400' :
                    index === 2 ? 'bg-orange-600' :
                    'bg-slate-300'
                  }`}>
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-slate-800 truncate">{book.title}</p>
                  </div>
                  <div className="badge badge-primary">
                    {book.loans} préstamos
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Usuarios por tipo */}
        <div className="card p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
            <i className="bx bxs-group text-blue-600 mr-2"></i>
            Lectores por Tipo
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.usersByType}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="type" />
                <YAxis />
                <RechartsTooltip />
                <RechartsBar dataKey="count" fill={COLORS.primary} radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Libros por género */}
      <div className="card p-6">
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
          <i className="bx bxs-category text-blue-600 mr-2"></i>
          Distribución de Libros por Género
        </h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={stats.booksByGenre}
                dataKey="count"
                nameKey="genre"
                cx="50%"
                cy="50%"
                outerRadius={120}
                label={(entry) => `${entry.genre}: ${entry.count}`}
              >
                {stats.booksByGenre.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                ))}
              </Pie>
              <RechartsTooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};