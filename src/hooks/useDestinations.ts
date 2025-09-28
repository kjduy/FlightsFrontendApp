import { useEffect, useState } from "react";
import type { Destination } from "../types";
import { createDestination, deleteDestination, getDestinations, updateDestination } from "../api/destinations";

type Message = { text: string; severity: "success" | "error" } | null;

export function useDestinations(initialRowsPerPage = 5) {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [message, setMessage] = useState<Message>(null);
  const [editing, setEditing] = useState<{ id: number; name: string } | null>(null);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(initialRowsPerPage);

  const fetchDestinations = async () => {
    try {
      const data = await getDestinations();
      setDestinations(data);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Error al obtener destinos";
      setMessage({ text: errorMessage, severity: "error" });
    }
  };

  useEffect(() => {
    fetchDestinations();
  }, []);

  const handleCreate = async (name: string) => {
    if (!name.trim()) return;
    try {
      await createDestination(name.trim());
      setMessage({ text: "Destino creado", severity: "success" });
      fetchDestinations();
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Error al crear destino";
      setMessage({ text: errorMessage, severity: "error" });
    }
  };

  const handleEditSave = async () => {
    if (!editing) return;
    if (!editing.name.trim()) {
      setMessage({ text: "El nombre no puede estar vacío", severity: "error" });
      return;
    }
    try {
      await updateDestination(editing.id, editing.name.trim());
      setMessage({ text: "Destino actualizado", severity: "success" });
      setEditing(null);
      fetchDestinations();
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Error al actualizar destino";
      setMessage({ text: errorMessage, severity: "error" });
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteDestination(id);
      setMessage({ text: "Destino eliminado", severity: "success" });
      setDestinations(destinations.filter((d) => d.id !== id));
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Error al eliminar destino";
      setMessage({ text: errorMessage, severity: "error" });
    }
  };

  const handleChangePage = (_: unknown, newPage: number) => setPage(newPage);
  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const [searchText, setSearchText] = useState("");
  const filteredDestinations = destinations.filter(d =>
    d.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const paginatedDestinations = filteredDestinations.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );
  const totalPages = Math.ceil(filteredDestinations.length / rowsPerPage);

  return {
    destinations,
    paginatedDestinations,
    totalPages,
    message,
    setMessage,
    editing,
    setEditing,
    page,
    rowsPerPage,
    searchText,
    setSearchText,
    handleChangePage,
    handleChangeRowsPerPage,
    handleCreate,
    handleEditSave,
    handleDelete,
  };
}
