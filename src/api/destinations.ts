import { getCSRFToken } from "../utils/csrf";
import type { Destination } from "../types";

const API_BASE = "/api/admin-destinations/";

export const getDestinations = async (): Promise<Destination[]> => {
  const res = await fetch(API_BASE, { credentials: "include" });
  if (!res.ok) throw new Error("Error al obtener destinos");
  return res.json();
};

export const createDestination = async (name: string) => {
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": getCSRFToken() || "",
    },
    credentials: "include",
    body: JSON.stringify({ name }),
  });

  let data;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  if (!res.ok) {
    const errorMessage = data?.name || data?.message || "Error al crear destino";
    throw new Error(errorMessage);
  }

  return data;
};

export const updateDestination = async (id: number, name: string) => {
  const res = await fetch(`${API_BASE}${id}/`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", "X-CSRFToken": getCSRFToken() || "" },
    credentials: "include",
    body: JSON.stringify({ name }),
  });
  let data;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  if (!res.ok) {
    const errorMessage = data?.name || data?.message || "Error al actualizar destino";
    throw new Error(errorMessage);
  }

  return data;
};

export const deleteDestination = async (id: number) => {
  const res = await fetch(`${API_BASE}${id}/`, {
    method: "DELETE",
    headers: { "X-CSRFToken": getCSRFToken() || "" },
    credentials: "include",
  });

  if (!res.ok) {
    let errorMessage = "Error al eliminar destino";
    const data = await res.json();
    if (data) errorMessage = data;
    throw new Error(errorMessage);
  }

  return true;
};

export const getDestinationsCached = async () => {
  const res = await fetch("/api/destinations-cached/", { credentials: "include" });
  if (!res.ok) throw new Error("Error al obtener destinos");
  return res.json();
};
