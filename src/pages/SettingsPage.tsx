import React from 'react';

export const SettingsPage: React.FC = () => {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">⚙️ Configuración</h1>
        <p className="text-gray-600">Configura los parámetros del sistema</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">Configuración General</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <h4 className="font-medium">Días de préstamo</h4>
                  <p className="text-sm text-gray-600">Días máximos para préstamos</p>
                </div>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">14 días</span>
              </div>
              
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <h4 className="font-medium">Multas por retraso</h4>
                  <p className="text-sm text-gray-600">Monto por día de retraso</p>
                </div>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full">$5.00</span>
              </div>
              
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <h4 className="font-medium">Renovaciones permitidas</h4>
                  <p className="text-sm text-gray-600">Número máximo de renovaciones</p>
                </div>
                <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full">2 veces</span>
              </div>
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold mb-4">Preferencias del Sistema</h3>
            <div className="space-y-3">
              <label className="flex items-center space-x-3">
                <input type="checkbox" className="rounded border-gray-300" defaultChecked />
                <span>Notificaciones por email</span>
              </label>
              <label className="flex items-center space-x-3">
                <input type="checkbox" className="rounded border-gray-300" defaultChecked />
                <span>Recordatorios automáticos</span>
              </label>
              <label className="flex items-center space-x-3">
                <input type="checkbox" className="rounded border-gray-300" />
                <span>Modo oscuro</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};