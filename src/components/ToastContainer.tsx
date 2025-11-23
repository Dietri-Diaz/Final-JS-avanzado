import React from 'react';
import { useNotification } from '../contexts/NotificationContext';

export const ToastContainer: React.FC = () => {
  const { notifications, removeNotification } = useNotification();

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 pointer-events-none">
      {notifications.map((notification) => {
        const typeConfig = {
          success: {
            icon: 'bx-check-circle',
            gradient: 'from-emerald-500 to-emerald-600',
            shadow: 'shadow-emerald-500/20',
          },
          error: {
            icon: 'bx-error-circle',
            gradient: 'from-secondary-500 to-secondary-600',
            shadow: 'shadow-secondary-500/20',
          },
          info: {
            icon: 'bx-info-circle',
            gradient: 'from-primary-500 to-primary-600',
            shadow: 'shadow-primary-500/20',
          },
          warning: {
            icon: 'bx-error',
            gradient: 'from-amber-500 to-amber-600',
            shadow: 'shadow-amber-500/20',
          },
        };

        const config = typeConfig[notification.type];

        return (
          <div
            key={notification.id}
            className={`pointer-events-auto animate-slide-in-right`}
          >
            <div
              className={`bg-gradient-to-r ${config.gradient} text-white rounded-xl shadow-2xl ${config.shadow} p-4 min-w-[320px] max-w-md`}
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <i className={`bx ${config.icon} text-2xl`}></i>
                </div>
                <div className="flex-1 pt-0.5">
                  <p className="font-medium text-white">
                    {notification.message}
                  </p>
                </div>
                <button
                  onClick={() => removeNotification(notification.id)}
                  className="flex-shrink-0 text-white/80 hover:text-white transition-colors"
                >
                  <i className="bx bx-x text-2xl"></i>
                </button>
              </div>

              {/* Progress bar */}
              <div className="mt-3 h-1 bg-white/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white/40 rounded-full animate-toast-progress"
                  style={{ animationDuration: `${notification.duration}ms` }}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};