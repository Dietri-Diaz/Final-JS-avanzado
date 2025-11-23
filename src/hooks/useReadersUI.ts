import { useMemo, useState } from "react";

export type Estado = "active" | "suspended";

export interface ReaderUI {
  id: string;
  nombre: string;
  email?: string;
  telefono?: string;
  estado: Estado;
  avatarColor?: string;
  fotoUrl?: string;
  direccion?: string;
  tipoMembresia?: string;
}

export function useReadersUI<T>(data: T[], mapItem?: (raw: T) => ReaderUI) {
  const [q, setQ] = useState("");
  const [estado, setEstado] = useState<"" | Estado>("");
  const [view, setView] = useState<"cards" | "rows">("cards");

  const items = useMemo<ReaderUI[]>(() => {
    const m = mapItem || ((x: any) => x as ReaderUI);
    return data.map(m);
  }, [data, mapItem]);

  const filtered = useMemo(() => {
    let list = items;
    const qq = q.trim().toLowerCase();
    
    if (qq) {
      list = list.filter(
        (i) =>
          i.nombre?.toLowerCase().includes(qq) ||
          i.email?.toLowerCase().includes(qq) ||
          i.telefono?.toLowerCase().includes(qq)
      );
    }
    
    if (estado) list = list.filter((i) => i.estado === estado);
    return list;
  }, [items, q, estado]);

  return { q, setQ, estado, setEstado, view, setView, items, filtered };
}

export function initialsFrom(name: string) {
  return (
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase() || "")
      .join("") || "U"
  );
}