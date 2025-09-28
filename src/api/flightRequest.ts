import type { FlightRequest } from "../types";
import { getCSRFToken } from "../utils/csrf";

const API_BASE = "/api/flight-requests/";

export const submitFlightRequest = async (destinationId: number, travelDate: string) => {
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": getCSRFToken() || "",
    },
    body: JSON.stringify({ destination_id: destinationId, travel_date: travelDate }),
    credentials: "include",
  });

  if (!res.ok) {
    const data = await res.json();
    const errors = Object.values(data)
      .map((value) => (Array.isArray(value) ? value.join(", ") : value))
      .join(" | ");
    throw new Error(errors || "Error al enviar la solicitud");
  }

  return res.json();
};

export const getFlightRequests = async (): Promise<FlightRequest[]> => {
  const res = await fetch(API_BASE, { credentials: "include" });
  if (!res.ok) throw new Error("No se pudieron obtener las solicitudes");
  return res.json();
};

export const markRequestReserved = async (id: string, notes?: string) => {
  const token = getCSRFToken();
  if (!token) throw new Error("Token CSRF no disponible");

  const body: Record<string, string> = {};
  if (notes) body.operator_notes = notes;

  const res = await fetch(`${API_BASE}${id}/mark-reserved/`, {
    method: "POST",
    headers: { 
      "X-CSRFToken": token, 
      "Content-Type": "application/json" 
    },
    credentials: "include",
    body: Object.keys(body).length ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || "No se pudo marcar como reservado");
  }

  return res.json();
};

export const getFlightRequest = async (id: string): Promise<FlightRequest> => {
  const res = await fetch(`${API_BASE}${id}/`, { credentials: "include" });
  if (!res.ok) throw new Error("Solicitud no encontrada");
  return res.json();
};

export const rejectRequest = async (id: string, notes: string) => {
  const token = getCSRFToken();
  if (!token) throw new Error("Token CSRF no disponible");

  const res = await fetch(`${API_BASE}${id}/reject/`, {
    method: "POST",
    headers: {
      "X-CSRFToken": token,
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({ operator_notes: notes }),
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.detail || "Error al rechazar la solicitud");
  }

  return res.json();
};
