import React from 'react';
import { Modal } from './Modal';

interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: 'danger' | 'warning' | 'info';
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirmar',
  cancelText = 'Cancelar',
  type = 'danger',
}) => {
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  const iconConfig = {
    danger: {
      icon: 'bx-error',
      color: 'text-secondary-600',
      bg: 'bg-secondary-100',
    },
    warning: {
      icon: 'bx-error-circle',
      color: 'text-amber-600',
      bg: 'bg-amber-100',
    },
    info: {
      icon: 'bx-info-circle',
      color: 'text-primary-600',
      bg: 'bg-primary-100',
    },
  };

  const config = iconConfig[type];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
      <div className="text-center py-4">
        {/* Icon */}
        <div className={`mx-auto w-16 h-16 rounded-full ${config.bg} flex items-center justify-center mb-4`}>
          <i className={`bx ${config.icon} text-4xl ${config.color}`}></i>
        </div>

        {/* Message */}
        <p className="text-slate-700 mb-8 text-lg">{message}</p>

        {/* Buttons */}
        <div className="flex justify-center space-x-3">
          <button
            onClick={onClose}
            className="btn-ghost px-6"
          >
            <i className="bx bx-x mr-1"></i>
            {cancelText}
          </button>
          <button
            onClick={handleConfirm}
            className={type === 'danger' ? 'btn-secondary px-6' : 'btn-primary px-6'}
          >
            <i className={`bx ${type === 'danger' ? 'bx-trash' : 'bx-check'} mr-1`}></i>
            {confirmText}
          </button>
        </div>
      </div>
    </Modal>
  );
};