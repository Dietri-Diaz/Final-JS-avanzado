import { useClienteUI, initialsFrom } from "../../hooks/useClientesUI";
import type { ClienteUI, Estado } from "../../hooks/useClientesUI";

interface Props<T = any> {
  data: T[];
  onOpen: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  mapItem?: (raw: T) => ClienteUI;
  titulo?: string;
  onCreate?: () => void;
}

function EstadoBadge({ estado }: { estado: Estado }) {
  const cls =
    estado === "activo"
      ? "bg-emerald-100 text-emerald-700"
      : "bg-rose-100 text-rose-700";
  return (
    <span
      className={`inline-block text-[11px] font-semibold px-2 py-1 rounded-full ${cls}`}
    >
      {estado.toUpperCase()}
    </span>
  );
}

export default function UsersIndexUI<T>({
  data,
  onOpen,
  onEdit,
  onDelete,
  mapItem,
  titulo = "Clientes",
  onCreate,
}: Props<T>) {
  const { q, setQ, estado, setEstado, view, setView, filtered } =
    useClienteUI<T>(data, mapItem);

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6 flex flex-wrap gap-3 items-center">
        <h1 className="text-2xl font-semibold text-slate-800 flex items-center gap-2">
          <i className="bx bx-group text-indigo-500 text-3xl" />
          {titulo}
        </h1>

        <div className="flex-1" />

        {onCreate && (
          <button
            onClick={onCreate}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700"
          >
            + Nuevo {titulo.slice(0, -1)}
          </button>
        )}

        <span className="text-sm text-slate-500">
          {filtered.length} {titulo.toLowerCase()}
        </span>
        <div className="flex items-center gap-2 flex-wrap">
          {/* botones de vista ya existentes */}
          <button
            onClick={() => setView("cards")}
            className={`inline-flex items-center gap-2 h-10 px-3 rounded-lg border ${
              view === "cards"
                ? "bg-indigo-600 text-white border-indigo-600"
                : "bg-white text-slate-700 border-slate-200"
            }`}
            title="Vista tarjetas"
          >
            <i className="bx bx-grid-alt" />
          </button>
          <button
            onClick={() => setView("rows")}
            className={`inline-flex items-center gap-2 h-10 px-3 rounded-lg border ${
              view === "rows"
                ? "bg-indigo-600 text-white border-indigo-600"
                : "bg-white text-slate-700 border-slate-200"
            }`}
            title="Vista tabla"
          >
            <i className="bx bx-list-ul" />
          </button>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <i className="bx bx-search absolute left-3 top-2.5 text-slate-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar por nombre, email o teléfono..."
              className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
          </div>
          <select
            value={estado}
            onChange={(e) => setEstado(e.target.value as any)}
            className="h-10 rounded-lg border border-slate-200"
          >
            <option value="">Estado (Todos)</option>
            <option value="activo">Activo</option>
            <option value="inactivo">Inactivo</option>
          </select>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setQ("");
                setEstado("");
              }}
              className="h-10 rounded-lg border border-slate-200 px-3"
            >
              Limpiar
            </button>
          </div>
        </div>
      </div>

      {/* Contenido */}
      {view === "cards" ? (
        <div className="grid gap-6 grid-cols-[repeat(auto-fill,minmax(280px,1fr))]">
          {filtered.length === 0 ? (
            <div className="text-center text-slate-500 bg-white rounded-xl shadow-sm p-12">
              No se encontraron {titulo.toLowerCase()}
            </div>
          ) : (
            filtered.map((c) => (
              <div
                key={c.id}
                onClick={() => onOpen(c.id)}
                className="bg-white rounded-xl shadow-sm hover:shadow-lg transition cursor-pointer overflow-hidden  border border-slate-400"
              >
                <div
                  className="p-6 text-white"
                  style={{
                    background: `linear-gradient(135deg, ${
                      c.avatarColor || "#6366f1"
                    }, ${c.avatarColor || "#6366f1"}dd)`,
                  }}
                >
                  <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center font-semibold text-lg mb-4 overflow-hidden">
                    {c.fotoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={c.fotoUrl}
                        className="w-14 h-14 object-cover"
                        alt={c.nombre}
                      />
                    ) : (
                      initialsFrom(c.nombre)
                    )}
                  </div>
                  <div>
                    <h3 className="text-white text-lg font-semibold">
                      {c.nombre}
                    </h3>
                    {c.email && (
                      <div className="text-sm opacity-90">{c.email}</div>
                    )}
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <EstadoBadge estado={c.estado} />
                  </div>
                  <div className="text-sm text-slate-600 space-y-1">
                    {c.telefono && (
                      <p>
                        <i className="bx bx-phone text-slate-400 mr-2" />
                        {c.telefono}
                      </p>
                    )}

                    {c.tipoMembresia && (
                      <p>
                        <i className="bx bx-id-card text-slate-400 mr-2" />
                        {c.tipoMembresia}
                      </p>
                    )}

                    {c.direccion && (
                      <p>
                        <i className="bx bx-map text-slate-400 mr-2" />
                        {c.direccion}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onEdit(c.id);
                      }}
                      className="btn-sm bg-amber-500 hover:bg-amber-600 text-white rounded-md px-3 py-2 text-xs font-semibold inline-flex items-center gap-1"
                    >
                      <i className="bx bx-edit" /> Editar
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm("¿Eliminar este registro?")) onDelete(c.id);
                      }}
                      className="btn-sm bg-rose-600 hover:bg-rose-700 text-white rounded-md px-3 py-2 text-xs font-semibold inline-flex items-center gap-1"
                    >
                      <i className="bx bx-trash" /> Eliminar
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-slate-50">
              <tr className="text-left text-xs font-semibold text-slate-600">
                <th className="p-3">Cliente</th>
                <th className="p-3">Email</th>
                <th className="p-3">Teléfono</th>
                <th className="p-3">Estado</th>
                <th className="p-3 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-6 text-center text-slate-500">
                    No se encontraron {titulo.toLowerCase()}
                  </td>
                </tr>
              )}
              {filtered.map((c) => (
                <tr
                  key={c.id}
                  onClick={() => onOpen(c.id)}
                  className="border-t hover:bg-slate-50 cursor-pointer"
                >
                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-full grid place-items-center text-xs font-bold text-white"
                        style={{ background: c.avatarColor || "#6366f1" }}
                      >
                        {initialsFrom(c.nombre)}
                      </div>
                      <div>
                        <div className="font-medium">{c.nombre}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-3">{c.email || "—"}</td>
                  <td className="p-3">{c.telefono || "—"}</td>
                  <td className="p-3">
                    <EstadoBadge estado={c.estado} />
                  </td>
                  <td className="p-3">
                    <div className="flex gap-3 justify-center">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onEdit(c.id);
                        }}
                        className="inline-flex items-center gap-1 text-amber-600 hover:text-amber-700"
                        title="Editar"
                      >
                        <i className="bx bx-edit" /> Editar
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm("¿Eliminar este registro?"))
                            onDelete(c.id);
                        }}
                        className="inline-flex items-center gap-1 text-rose-600 hover:text-rose-700"
                        title="Eliminar"
                      >
                        <i className="bx bx-trash" /> Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {/* Aquí puedes agregar paginación si la necesitas */}
        </div>
      )}
    </div>
  );
}

export type { ClienteUI, Estado };
