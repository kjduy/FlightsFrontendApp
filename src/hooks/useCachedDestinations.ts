import { useEffect, useState } from "react";
import type { Destination, Snackbar } from "../types";
import { getDestinationsCached } from "../api/destinations";

export function useCachedDestinations() {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [snackbar, setSnackbar] = useState<Snackbar>({
    open: false,
    message: "",
    severity: "success",
  });

  useEffect(() => {
    const loadDestinations = async () => {
      try {
        const data = await getDestinationsCached();
        setDestinations(data);
      } catch (err: unknown) {
        let message = "Error de conexión";
        if (err instanceof Error) {
          message = err.message;
        }
        setSnackbar({
          open: true,
          message,
          severity: "error",
        });
      }
    };
    loadDestinations();
  }, []);

  return { destinations, snackbar, setSnackbar };
}
