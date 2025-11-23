import React from 'react';

export const ReportsPage: React.FC = () => {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">📊 Reportes y Estadísticas</h1>
        <p className="text-gray-600">Visualiza los reportes del sistema bibliotecario</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
          <h3 className="font-bold text-lg mb-2">Libros Prestados</h3>
          <p className="text-3xl font-bold text-blue-600">24</p>
          <p className="text-sm text-gray-500">Este mes</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
          <h3 className="font-bold text-lg mb-2">Usuarios Activos</h3>
          <p className="text-3xl font-bold text-green-600">156</p>
          <p className="text-sm text-gray-500">Registrados</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-yellow-500">
          <h3 className="font-bold text-lg mb-2">Préstamos Vencidos</h3>
          <p className="text-3xl font-bold text-yellow-600">3</p>
          <p className="text-sm text-gray-500">Por regularizar</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4">Reportes Disponibles</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer">
            <h4 className="font-medium mb-2">📈 Préstamos por Mes</h4>
            <p className="text-sm text-gray-600">Reporte mensual de préstamos</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer">
            <h4 className="font-medium mb-2">📚 Libros Más Populares</h4>
            <p className="text-sm text-gray-600">Top 10 libros más prestados</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer">
            <h4 className="font-medium mb-2">👥 Actividad de Usuarios</h4>
            <p className="text-sm text-gray-600">Reporte de usuarios activos</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer">
            <h4 className="font-medium mb-2">⏰ Préstamos Vencidos</h4>
            <p className="text-sm text-gray-600">Lista de préstamos por vencer</p>
          </div>
        </div>
      </div>
    </div>
  );
};