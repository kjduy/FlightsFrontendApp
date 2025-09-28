import { useState } from "react";
import { submitFlightRequest } from "../api/flightRequest";
import type { Form, Snackbar } from "../types";

export function useFlightRequestForm() {
  const [form, setForm] = useState<Form>({ destinationId: "", travelDate: "" });
  const [snackbar, setSnackbar] = useState<Snackbar>({
    open: false,
    message: "",
    severity: "success",
  });

  const handleChange = (field: keyof Form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.destinationId || !form.travelDate) {
      setSnackbar({
        open: true,
        message: "Por favor completa todos los campos",
        severity: "error",
      });
      return false;
    }

    try {
      await submitFlightRequest(Number(form.destinationId), form.travelDate);
      setSnackbar({
        open: true,
        message: "Solicitud enviada correctamente!",
        severity: "success",
      });
      setForm({ destinationId: "", travelDate: "" });
      return true;
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Error al enviar la solicitud";
      setSnackbar({
        open: true,
        message: errorMessage,
        severity: "error",
      });
      return false;
    }
  };

  return { form, handleChange, handleSubmit, snackbar, setSnackbar };
}
