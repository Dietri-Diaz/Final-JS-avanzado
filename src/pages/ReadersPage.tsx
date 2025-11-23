import React, { useEffect, useState } from 'react';
import ReadersIndexUI from '../components/ReadersIndexUI';
import { ReaderForm } from '../components/ReaderForm';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { useNotification } from '../contexts/NotificationContext';
import type { User } from '../types';
import type { ReaderUI } from '../hooks/useReadersUI';
import type { ReaderFormValues } from '../components/ReaderForm';

const API_URL = 'http://localhost:3001';

export const ReadersPage: React.FC = () => {
  const [readers, setReaders] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingReader, setEditingReader] = useState<User | null>(null);
  const [deletingReader, setDeletingReader] = useState<User | null>(null);
  
  const { success, error: showError } = useNotification();

  // Cargar lectores
  useEffect(() => {
    fetchReaders();
  }, []);

  const fetchReaders = async () => {
    try {
      const res = await fetch(`${API_URL}/users`);
      const data = await res.json();
      setReaders(data);
    } catch (err) {
      showError('Error al cargar lectores');
      console.error('Error obteniendo lectores', err);
    } finally {
      setLoading(false);
    }
  };

  // Mapear User -> ReaderUI (para las tarjetas)
  const mapUserToReader = (u: User): ReaderUI => ({
    id: u.id,
    nombre: u.name,
    email: u.email,
    telefono: u.phone,
    estado: u.status === 'active' ? 'active' : 'suspended',
    avatarColor: '#6366f1',
    fotoUrl: undefined,
    direccion: u.address,
    tipoMembresia:
      u.membershipType === 'student'
        ? 'Estudiante'
        : u.membershipType === 'teacher'
        ? 'Profesor'
        : 'Externo',
  });

  const handleOpen = (id: string) => {
    const reader = readers.find((r) => r.id === id);
    if (reader) {
      // Aquí podrías abrir un modal con detalles completos
      setEditingReader(reader);
      setShowForm(true);
    }
  };

  const handleCreateClick = () => {
    setEditingReader(null);
    setShowForm(true);
  };

  const handleEdit = (id: string) => {
    const reader = readers.find((r) => r.id === id) || null;
    setEditingReader(reader);
    setShowForm(true);
  };

  const handleDeleteClick = (id: string) => {
    const reader = readers.find((r) => r.id === id) || null;
    setDeletingReader(reader);
  };

  const handleDeleteConfirm = async () => {
    if (!deletingReader) return;

    try {
      await fetch(`${API_URL}/users/${deletingReader.id}`, { method: 'DELETE' });
      setReaders((prev) => prev.filter((r) => r.id !== deletingReader.id));
      success('Lector eliminado exitosamente');
      setDeletingReader(null);
    } catch (err) {
      showError('Error al eliminar lector');
    }
  };

  const handleSubmit = async (values: ReaderFormValues) => {
    try {
      if (editingReader) {
        // EDITAR
        const updated: User = { ...editingReader, ...values };
        const res = await fetch(`${API_URL}/users/${editingReader.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updated),
        });
        const saved = await res.json();
        setReaders((prev) => prev.map((r) => (r.id === saved.id ? saved : r)));
        success('Lector actualizado exitosamente');
      } else {
        // CREAR
        const newReader: User = {
          id: Date.now().toString(),
          createdAt: new Date().toISOString().split('T')[0],
          ...values,
        };
        const res = await fetch(`${API_URL}/users`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newReader),
        });
        const saved = await res.json();
        setReaders((prev) => [...prev, saved]);
        success('Lector creado exitosamente');
      }

      setShowForm(false);
      setEditingReader(null);
    } catch (err) {
      showError(editingReader ? 'Error al actualizar lector' : 'Error al crear lector');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Formulario arriba de las tarjetas */}
      {showForm && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <ReaderForm
            initialData={editingReader}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowForm(false);
              setEditingReader(null);
            }}
          />
        </div>
      )}

      {/* Listado con la interfaz de tarjetas */}
      <ReadersIndexUI
        data={readers}
        onOpen={handleOpen}
        onEdit={handleEdit}
        onDelete={handleDeleteClick}
        onCreate={handleCreateClick}
        mapItem={mapUserToReader}
        titulo="Lectores"
      />

      {/* Dialog de confirmación para eliminar */}
      <ConfirmDialog
        isOpen={!!deletingReader}
        onClose={() => setDeletingReader(null)}
        onConfirm={handleDeleteConfirm}
        title="Eliminar Lector"
        message={`¿Estás seguro de eliminar al lector "${deletingReader?.name}"? Esta acción no se puede deshacer.`}
        confirmText="Eliminar"
        type="danger"
      />
    </div>
  );
};