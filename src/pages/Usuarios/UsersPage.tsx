import React, { useEffect, useState } from "react";
import IndexClientesView from "./Usuarios/IndexClientesView";
import type { User } from "../types";
import type { ClienteUI } from "./Usuarios/UsersIndexUI";
import { UserForm } from "./Usuarios/UserForm";

const API_URL = "http://localhost:3001";

type UserFormValues = Omit<User, "id" | "createdAt">;

export const UsersPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  // Cargar usuarios
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch(`${API_URL}/users`);
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        console.error("Error obteniendo usuarios", err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // Mapear User -> ClienteUI (para las tarjetas tipo la imagen)
  const mapUserToCliente = (u: User): ClienteUI => ({
    id: u.id,
    nombre: u.name,
    email: u.email,
    telefono: u.phone,
    estado: u.status === "active" ? "activo" : "inactivo",
    avatarColor: "#6366f1",
    fotoUrl: undefined,
    direccion: u.address,
    tipoMembresia:
      u.membershipType === "student"
        ? "Estudiante"
        : u.membershipType === "teacher"
        ? "Profesor"
        : "Externo",
  });

  const handleOpen = (id: string) => {
    const u = users.find((user) => user.id === id);
    if (u) {
      alert(`Usuario: ${u.name}`);
    }
  };

  const handleCreateClick = () => {
    setEditingUser(null);
    setShowForm(true);
  };

  const handleEdit = (id: string) => {
    const u = users.find((user) => user.id === id) || null;
    setEditingUser(u);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("¿Eliminar este usuario?")) return;

    await fetch(`${API_URL}/users/${id}`, { method: "DELETE" });
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const handleSubmit = async (values: UserFormValues) => {
    if (editingUser) {
      // EDITAR
      const updated: User = { ...editingUser, ...values };
      const res = await fetch(`${API_URL}/users/${editingUser.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });
      const saved = await res.json();
      setUsers((prev) => prev.map((u) => (u.id === saved.id ? saved : u)));
    } else {
      // CREAR
      const newUser: User = {
        id: Date.now().toString(),
        createdAt: new Date().toISOString().split("T")[0],
        ...values,
      };
      const res = await fetch(`${API_URL}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      });
      const saved = await res.json();
      setUsers((prev) => [...prev, saved]);
    }

    setShowForm(false);
  };

  if (loading) {
    return <div className="p-6">Cargando usuarios...</div>;
  }

  return (
    <div className="space-y-4">
      {/* Formulario arriba de las tarjetas */}
      {showForm && (
        <div className="bg-white rounded-xl shadow-sm p-4">
          <UserForm
            initialData={editingUser}
            onSubmit={handleSubmit}
            onCancel={() => setShowForm(false)}
          />
        </div>
      )}

      {/* Listado con la interfaz de tarjetas */}
      <IndexClientesView
        data={users}
        onOpen={handleOpen}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onCreate={handleCreateClick}
        mapItem={mapUserToCliente}
        titulo="Empleados"
      />
    </div>
  );
};
