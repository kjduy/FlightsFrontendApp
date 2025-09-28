import { useState, useCallback, useEffect } from "react";
import type { FlightRequest } from "../types";
import { getFlightRequests, markRequestReserved } from "../api/flightRequest";

export function useOperatorRequests(initialRowsPerPage = 5) {
  const [requests, setRequests] = useState<FlightRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(initialRowsPerPage);

  const loadRequests = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const data = await getFlightRequests();
      setRequests(data);
    } catch (err: unknown) {
      console.error(err);
      setRequests([]);
      const message = err instanceof Error ? err.message : "Error al cargar solicitudes";
      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRequests();
  }, [loadRequests]);

  const handleMarkReserved = async (id: string) => {
    try {
      await markRequestReserved(id);
      loadRequests();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Error al marcar como reservado";
      setErrorMsg(message);
    }
  };

  const [filterStatus, setFilterStatus] = useState<string>("");

  const filteredRequests = filterStatus
    ? requests.filter((r) => r.status === filterStatus)
    : requests;

  const paginatedRequests = filteredRequests.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const totalPages = Math.ceil(filteredRequests.length / rowsPerPage);

  const handleChangePage = (_: unknown, newPage: number) => setPage(newPage);

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return {
    requests,
    paginatedRequests,
    totalPages,
    page,
    rowsPerPage,
    loading,
    errorMsg,
    filterStatus,
    setFilterStatus,
    setErrorMsg,
    handleMarkReserved,
    handleChangePage,
    handleChangeRowsPerPage,
  };
}
