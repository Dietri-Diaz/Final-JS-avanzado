import React from 'react';
import { useReadersUI, initialsFrom } from '../hooks/useReadersUI';
import type { ReaderUI, Estado } from '../hooks/useReadersUI';

interface Props<T = any> {
  data: T[];
  onOpen: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  mapItem?: (raw: T) => ReaderUI;
  titulo?: string;
  onCreate?: () => void;
}

function EstadoBadge({ estado }: { estado: Estado }) {
  const config = {
    active: {
      bg: 'bg-emerald-100',
      text: 'text-emerald-700',
      icon: 'bx-check-circle',
      label: 'ACTIVO',
    },
    suspended: {
      bg: 'bg-secondary-100',
      text: 'text-secondary-700',
      icon: 'bx-x-circle',
      label: 'SUSPENDIDO',
    },
  };

  const { bg, text, icon, label } = config[estado];

  return (
    <span className={`badge ${bg} ${text} flex items-center`}>
      <i className={`bx ${icon} mr-1`}></i>
      {label}
    </span>
  );
}

export default function ReadersIndexUI<T>({
  data,
  onOpen,
  onEdit,
  onDelete,
  mapItem,
  titulo = "Lectores",
  onCreate,
}: Props<T>) {
  const { q, setQ, estado, setEstado, view, setView, filtered } =
    useReadersUI<T>(data, mapItem);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="card mb-6">
        <div className="p-6 flex flex-wrap gap-3 items-center">
          <div className="flex items-center space-x-3">
            <div className="icon-circle icon-circle-primary">
              <i className="bx bx-group text-2xl"></i>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800">{titulo}</h1>
              <p className="text-sm text-slate-600">{filtered.length} {titulo.toLowerCase()}</p>
            </div>
          </div>

          <div className="flex-1" />

          {onCreate && (
            <button
              onClick={onCreate}
              className="btn-primary"
            >
              <i className="bx bx-plus mr-1"></i>
              Nuevo {titulo.slice(0, -1) || 'Lector'}
            </button>
          )}

          <div className="flex items-center gap-2">
            <button
              onClick={() => setView("cards")}
              className={`inline-flex items-center gap-2 h-10 px-3 rounded-lg border transition-all duration-200 ${
                view === "cards"
                  ? "bg-gradient-to-r from-primary-600 to-primary-700 text-white border-primary-600 shadow-button"
                  : "bg-white text-slate-700 border-slate-200 hover:border-primary-300 hover:bg-primary-50"
              }`}
              title="Vista tarjetas"
            >
              <i className="bx bx-grid-alt"></i>
            </button>
            <button
              onClick={() => setView("rows")}
              className={`inline-flex items-center gap-2 h-10 px-3 rounded-lg border transition-all duration-200 ${
                view === "rows"
                  ? "bg-gradient-to-r from-primary-600 to-primary-700 text-white border-primary-600 shadow-button"
                  : "bg-white text-slate-700 border-slate-200 hover:border-primary-300 hover:bg-primary-50"
              }`}
              title="Vista tabla"
            >
              <i className="bx bx-list-ul"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="card p-4 mb-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <i className="bx bx-search absolute left-3 top-2.5 text-slate-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar por nombre, email o teléfono..."
              className="input pl-10"
            />
          </div>
          <select
            value={estado}
            onChange={(e) => setEstado(e.target.value as any)}
            className="select"
          >
            <option value="">Estado (Todos)</option>
<option value="active">Activo</option>
<option value="suspended">Suspendido</option>
          </select>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setQ("");
                setEstado("");
              }}
              className="btn-ghost"
            >
              <i className="bx bx-refresh mr-1"></i>
              Limpiar
            </button>
          </div>
        </div>
      </div>

      {/* Contenido */}
      {view === "cards" ? (
        <div className="grid gap-6 grid-cols-[repeat(auto-fill,minmax(320px,1fr))]">
          {filtered.length === 0 ? (
            <div className="card p-12 text-center col-span-full">
              <div className="icon-circle icon-circle-primary mx-auto mb-4">
                <i className="bx bx-search-alt text-3xl"></i>
              </div>
              <p className="text-slate-600">No se encontraron {titulo.toLowerCase()}</p>
            </div>
          ) : (
            filtered.map((c) => (
              <div
                key={c.id}
                onClick={() => onOpen(c.id)}
                className="card-interactive group overflow-hidden"
              >
                <div
                  className="p-6 text-white relative overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${
                      c.avatarColor || "#3b82f6"
                    }, ${c.avatarColor || "#2563eb"})`,
                  }}
                >
                  {/* Decorative elements */}
                  <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full"></div>
                  <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full"></div>

                  <div className="relative">
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center font-bold text-xl mb-4 overflow-hidden border-2 border-white/30 group-hover:scale-110 transition-transform duration-300">
                      {c.fotoUrl ? (
                        <img
                          src={c.fotoUrl}
                          className="w-16 h-16 object-cover"
                          alt={c.nombre}
                        />
                      ) : (
                        initialsFrom(c.nombre)
                      )}
                    </div>
                    <div>
                      <h3 className="text-white text-lg font-bold">
                        {c.nombre}
                      </h3>
                      {c.email && (
                        <div className="text-sm opacity-90 flex items-center mt-1">
                          <i className="bx bx-envelope mr-1"></i>
                          {c.email}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="p-6 space-y-4 bg-gradient-to-br from-white to-slate-50">
                  <div>
                    <EstadoBadge estado={c.estado} />
                  </div>
                  <div className="text-sm text-slate-600 space-y-2">
                    {c.telefono && (
                      <p className="flex items-center">
                        <i className="bx bx-phone text-primary-600 mr-2"></i>
                        {c.telefono}
                      </p>
                    )}

                    {c.tipoMembresia && (
                      <p className="flex items-center">
                        <i className="bx bx-id-card text-primary-600 mr-2"></i>
                        {c.tipoMembresia}
                      </p>
                    )}

                    {c.direccion && (
                      <p className="flex items-center">
                        <i className="bx bx-map text-primary-600 mr-2"></i>
                        {c.direccion}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-2 pt-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onEdit(c.id);
                      }}
                      className="flex-1 btn-primary py-2 text-xs"
                    >
                      <i className="bx bx-edit mr-1"></i> Editar
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete(c.id);
                      }}
                      className="flex-1 btn-secondary py-2 text-xs"
                    >
                      <i className="bx bx-trash mr-1"></i> Eliminar
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="card overflow-hidden">
          <table className="min-w-full">
            <thead className="bg-gradient-to-r from-slate-50 to-slate-100">
              <tr>
                <th className="table-header">Lector</th>
                <th className="table-header">Email</th>
                <th className="table-header">Teléfono</th>
                <th className="table-header">Membresía</th>
                <th className="table-header">Estado</th>
                <th className="table-header text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-12 text-center">
                    <div className="icon-circle icon-circle-primary mx-auto mb-3">
                      <i className="bx bx-search-alt text-2xl"></i>
                    </div>
                    <p className="text-slate-600">No se encontraron {titulo.toLowerCase()}</p>
                  </td>
                </tr>
              )}
              {filtered.map((c) => (
                <tr
                  key={c.id}
                  onClick={() => onOpen(c.id)}
                  className="table-row cursor-pointer"
                >
                  <td className="table-cell">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-full grid place-items-center text-xs font-bold text-white"
                        style={{ background: c.avatarColor || "#3b82f6" }}
                      >
                        {initialsFrom(c.nombre)}
                      </div>
                      <div>
                        <div className="font-medium text-slate-900">{c.nombre}</div>
                      </div>
                    </div>
                  </td>
                  <td className="table-cell">{c.email || "—"}</td>
                  <td className="table-cell">{c.telefono || "—"}</td>
                  <td className="table-cell">{c.tipoMembresia || "—"}</td>
                  <td className="table-cell">
                    <EstadoBadge estado={c.estado} />
                  </td>
                  <td className="table-cell">
                    <div className="flex gap-2 justify-center">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onEdit(c.id);
                        }}
                        className="btn-primary py-1.5 px-3 text-xs"
                      >
                        <i className="bx bx-edit mr-1"></i> Editar
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDelete(c.id);
                        }}
                        className="btn-secondary py-1.5 px-3 text-xs"
                      >
                        <i className="bx bx-trash mr-1"></i> Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export type { ReaderUI, Estado };