import React, { useState, useEffect } from "react";
import type { User } from "../../types";

export type UserFormValues = Omit<User, "id" | "createdAt">;

interface UserFormProps {
  initialData?: User | null;
  onSubmit: (values: UserFormValues) => Promise<void> | void;
  onCancel: () => void;
}

export const UserForm: React.FC<UserFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
}) => {
  const [values, setValues] = useState<UserFormValues>({
    name: "",
    email: "",
    phone: "",
    address: "",
    membershipId: "",
    membershipType: "student",
    membershipExpiry: "",
    status: "active",
  });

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
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(values);
  };

  const isEdit = Boolean(initialData);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-lg font-semibold text-slate-800 mb-2">
        {isEdit ? "Editar usuario" : "Nuevo usuario"}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Nombre completo
          </label>
          <input
            name="name"
            value={values.name}
            onChange={handleChange}
            className="w-full h-10 px-3 rounded-lg border border-slate-300"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Email
          </label>
          <input
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            className="w-full h-10 px-3 rounded-lg border border-slate-300"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Teléfono
          </label>
          <input
            name="phone"
            value={values.phone}
            onChange={handleChange}
            className="w-full h-10 px-3 rounded-lg border border-slate-300"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Dirección
          </label>
          <input
            name="address"
            value={values.address}
            onChange={handleChange}
            className="w-full h-10 px-3 rounded-lg border border-slate-300"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Tipo de membresía
          </label>
          <select
            name="membershipType"
            value={values.membershipType}
            onChange={handleChange}
            className="w-full h-10 px-3 rounded-lg border border-slate-300"
          >
            <option value="student">Estudiante</option>
            <option value="teacher">Profesor</option>
            <option value="external">Externo</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            ID de membresía
          </label>
          <input
            name="membershipId"
            value={values.membershipId}
            onChange={handleChange}
            className="w-full h-10 px-3 rounded-lg border border-slate-300"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Vencimiento membresía
          </label>
          <input
            name="membershipExpiry"
            type="date"
            value={values.membershipExpiry}
            onChange={handleChange}
            className="w-full h-10 px-3 rounded-lg border border-slate-300"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Estado
          </label>
          <select
            name="status"
            value={values.status}
            onChange={handleChange}
            className="w-full h-10 px-3 rounded-lg border border-slate-300"
          >
            <option value="active">Activo</option>
            <option value="suspended">Suspendido</option>
          </select>
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="h-10 px-4 rounded-lg border border-slate-300 text-slate-700"
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="h-10 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
        >
          {isEdit ? "Guardar cambios" : "Crear usuario"}
        </button>
      </div>
    </form>
  );
};
