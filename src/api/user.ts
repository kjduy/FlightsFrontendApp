import type { User } from "../types";
import { getCSRFToken } from "../utils/csrf";;

export const loginUser = async (username: string, password: string) => {
  const res = await fetch("/api-auth/login/", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      "X-CSRFToken": getCSRFToken() || "",
    },
    body: new URLSearchParams({ username, password }),
    credentials: "include",
  });

  if (!res.ok) {
    throw new Error("Usuario o contraseña incorrectos");
  }

  const userRes = await fetch("/api/current-user/", { credentials: "include" });
  if (!userRes.ok) throw new Error("Error al obtener información del usuario");
  return await userRes.json();
};

export const getCurrentUser = async (): Promise<User | null> => {
  try {
    const res = await fetch("/api/current-user/", { credentials: "include" });
    if (!res.ok) return null;
    const data = await res.json();

    if (!data.username) return null;

    return {
      username: data.username,
      isAdmin: data.isAdmin,
      isOperator: data.isOperator,
    };
  } catch (err) {
    console.error("Error al obtener usuario:", err);
    return null;
  }
};

export const logoutUser = async () => {
  await fetch("/api/logout/", { 
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      "X-CSRFToken": getCSRFToken() || "",
    },
    credentials: "include" 
  });
};
