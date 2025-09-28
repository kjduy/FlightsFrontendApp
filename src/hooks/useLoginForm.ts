import { useState } from "react";
import { loginUser } from "../api/user";
import type { User } from "../types";

export function useLoginForm(setUser: React.Dispatch<React.SetStateAction<User | null>>) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (field: "username" | "password", value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.username.trim() || !form.password) {
      setError("Por favor completa todos los campos");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await loginUser(form.username, form.password);
      setUser({
        username: data.username ?? null,
        isAdmin: data.isAdmin,
        isOperator: data.isOperator,
      });
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Error al iniciar sesión";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return {
    form,
    loading,
    error,
    handleChange,
    handleSubmit,
    setError,
  };
}
