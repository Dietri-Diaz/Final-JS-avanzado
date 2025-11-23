import React, { useState, useEffect } from 'react';
import type { User } from '../types';

export type ReaderFormValues = Omit<User, 'id' | 'createdAt'>;

interface ReaderFormProps {
  initialData?: User | null;
  onSubmit: (values: ReaderFormValues) => Promise<void> | void;
  onCancel: () => void;
}

export const ReaderForm: React.FC<ReaderFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
}) => {
  const [values, setValues] = useState<ReaderFormValues>({
    name: '',
    email: '',
    phone: '',
    address: '',
    membershipId: '',
    membershipType: 'student',
    membershipExpiry: '',
    status: 'active',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initialData) {
      setValues({
        name: initialData.name,
        email: initialData.email,
        phone: initialData.phone,
        address: initialData.address,
        membershipId: initialData.membershipId,
        membershipType: initialData.membershipType,
        membershipExpiry: initialData.membershipExpiry,
        status: initialData.status,
      });
    }
  }, [initialData]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!values.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    }

    if (!values.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      newErrors.email = 'Email inválido';
    }

    if (!values.membershipId.trim()) {
      newErrors.membershipId = 'El ID de membresía es requerido';
    }

    if (!values.membershipExpiry) {
      newErrors.membershipExpiry = 'La fecha de vencimiento es requerida';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    await onSubmit(values);
  };

  const isEdit = Boolean(initialData);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
          <i className={`bx ${isEdit ? 'bx-edit' : 'bx-user-plus'} text-indigo-600`}></i>
          {isEdit ? 'Editar Lector' : 'Nuevo Lector'}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            <i className="bx bx-user text-slate-400 mr-1"></i>
            Nombre completo *
          </label>
          <input
            name="name"
            value={values.name}
            onChange={handleChange}
            className={`w-full h-10 px-3 rounded-lg border ${
              errors.name ? 'border-red-500' : 'border-slate-300'
            } focus:outline-none focus:ring-2 focus:ring-indigo-200`}
            placeholder="Ej: Juan Pérez"
          />
          {errors.name && (
            <p className="text-red-500 text-xs mt-1">{errors.name}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            <i className="bx bx-envelope text-slate-400 mr-1"></i>
            Email *
          </label>
          <input
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            className={`w-full h-10 px-3 rounded-lg border ${
              errors.email ? 'border-red-500' : 'border-slate-300'
            } focus:outline-none focus:ring-2 focus:ring-indigo-200`}
            placeholder="ejemplo@correo.com"
          />
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">{errors.email}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            <i className="bx bx-phone text-slate-400 mr-1"></i>
            Teléfono
          </label>
          <input
            name="phone"
            value={values.phone}
            onChange={handleChange}
            className="w-full h-10 px-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            placeholder="+51 999 999 999"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            <i className="bx bx-map text-slate-400 mr-1"></i>
            Dirección
          </label>
          <input
            name="address"
            value={values.address}
            onChange={handleChange}
            className="w-full h-10 px-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            placeholder="Av. Principal 123"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            <i className="bx bx-id-card text-slate-400 mr-1"></i>
            Tipo de membresía *
          </label>
          <select
            name="membershipType"
            value={values.membershipType}
            onChange={handleChange}
            className="w-full h-10 px-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          >
            <option value="student">Estudiante</option>
            <option value="teacher">Profesor</option>
            <option value="external">Externo</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            <i className="bx bx-barcode text-slate-400 mr-1"></i>
            ID de membresía *
          </label>
          <input
            name="membershipId"
            value={values.membershipId}
            onChange={handleChange}
            className={`w-full h-10 px-3 rounded-lg border ${
              errors.membershipId ? 'border-red-500' : 'border-slate-300'
            } focus:outline-none focus:ring-2 focus:ring-indigo-200`}
            placeholder="LEC001"
          />
          {errors.membershipId && (
            <p className="text-red-500 text-xs mt-1">{errors.membershipId}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            <i className="bx bx-calendar text-slate-400 mr-1"></i>
            Vencimiento membresía *
          </label>
          <input
            name="membershipExpiry"
            type="date"
            value={values.membershipExpiry}
            onChange={handleChange}
            className={`w-full h-10 px-3 rounded-lg border ${
              errors.membershipExpiry ? 'border-red-500' : 'border-slate-300'
            } focus:outline-none focus:ring-2 focus:ring-indigo-200`}
          />
          {errors.membershipExpiry && (
            <p className="text-red-500 text-xs mt-1">{errors.membershipExpiry}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            <i className="bx bx-check-circle text-slate-400 mr-1"></i>
            Estado *
          </label>
          <select
            name="status"
            value={values.status}
            onChange={handleChange}
            className="w-full h-10 px-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          >
            <option value="active">Activo</option>
            <option value="suspended">Suspendido</option>
          </select>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
        <button
          type="button"
          onClick={onCancel}
          className="h-10 px-4 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors font-medium"
        >
          <i className="bx bx-x mr-1"></i>
          Cancelar
        </button>
        <button
          type="submit"
          className="h-10 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-colors"
        >
          <i className={`bx ${isEdit ? 'bx-save' : 'bx-plus'} mr-1`}></i>
          {isEdit ? 'Guardar cambios' : 'Crear lector'}
        </button>
      </div>
    </form>
  );
};