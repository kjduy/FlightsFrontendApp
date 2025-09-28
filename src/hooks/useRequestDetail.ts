import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getFlightRequest, markRequestReserved, rejectRequest } from "../api/flightRequest";
import type { FlightRequest } from "../types";

type Message = { text: string; severity: "success" | "error" } | null;

export function useRequestDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [req, setReq] = useState<FlightRequest | null>(null);
  const [loading, setLoading] = useState(true);
  const [notes, setNotes] = useState("");
  const [message, setMessage] = useState<Message>(null);

  useEffect(() => {
    if (!id) return;
    const load = async () => {
      setLoading(true);
      try {
        const data = await getFlightRequest(id);
        setReq(data);
        setNotes(data.operatorNotes || "");
      } catch (err: unknown) {
        const text = err instanceof Error ? err.message : "Error al obtener la solicitud";
        setMessage({ text, severity: "error" });
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleAction = async (action: "reserve" | "reject") => {
    if (!id) return;
    try {
      if (action === "reserve") await markRequestReserved(id, notes);
      if (action === "reject") await rejectRequest(id, notes);
      setMessage({
        text: action === "reserve" ? "Marcado como reservado" : "Solicitud rechazada",
        severity: "success",
      });
      setTimeout(() => navigate("/operator/requests"), 1500);
    } catch (err: unknown) {
      const text = err instanceof Error ? err.message : "Error al realizar la acción";
      setMessage({ text, severity: "error" });
    }
  };

  return {
    req,
    loading,
    notes,
    setNotes,
    message,
    setMessage,
    handleAction,
  };
}
