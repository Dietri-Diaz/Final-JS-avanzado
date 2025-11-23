import UsersIndexUI from "./UsersIndexUI";
import type { ClienteUI } from "./UsersIndexUI";

export default function IndexClientesView({
  data,
  onOpen,
  onEdit,
  onDelete,
  onCreate,
  mapItem,
  titulo = "Clientes",
}: {
  data: any[];
  onOpen: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onCreate?: () => void;
  mapItem?: (raw: any) => ClienteUI;
  titulo?: string;
}) {
  return (
    <UsersIndexUI
      data={data}
      onOpen={onOpen}
      onEdit={onEdit}
      onDelete={onDelete}
      mapItem={mapItem}
      titulo={titulo}
      onCreate={onCreate}
    />
  );
}
