import React from "react";
import type { User } from "../types";
import {
  Box,
  TextField,
  Button,
  MenuItem,
  Typography,
  Snackbar,
  Alert,
  Paper,
} from "@mui/material";
import { useCachedDestinations } from "../hooks/useCachedDestinations";
import { useFlightRequestForm } from "../hooks/useFlightRequestForm";

interface FlightRequestFormProps {
  user: User | null;
}

const FlightRequestForm: React.FC<FlightRequestFormProps> = ({ user }) => {
  const { destinations, snackbar: destSnackbar, setSnackbar: setDestSnackbar } = useCachedDestinations();
  const { form, handleChange, handleSubmit, snackbar, setSnackbar } = useFlightRequestForm();

  if (!user || !user.username) {
    return (
      <Typography variant="h6" textAlign="center" mt={4}>
        Debes iniciar sesión para solicitar un vuelo.
      </Typography>
    );
  }

  return (
    <Box display="flex" justifyContent="center" mt={6}>
      <Paper
        sx={{
          p: 4,
          width: 360,
          borderRadius: 3,
          boxShadow: 5,
          display: "flex",
          flexDirection: "column",
          gap: 3,
        }}
      >
        <Typography variant="h5" textAlign="center" fontWeight={600}>
          Solicitar Vuelo
        </Typography>

        <TextField
          select
          label="Destino"
          value={form.destinationId}
          onChange={(e) => handleChange("destinationId", e.target.value)}
          required
          fullWidth
        >
          <MenuItem value="">Selecciona un destino</MenuItem>
          {destinations.map((d) => (
            <MenuItem key={d.id} value={d.id}>
              {d.name}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          label="Fecha de viaje"
          type="date"
          InputLabelProps={{ shrink: true }}
          value={form.travelDate}
          onChange={(e) => handleChange("travelDate", e.target.value)}
          required
          fullWidth
          inputProps={{ min: new Date().toISOString().split("T")[0] }}
        />

        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          onClick={handleSubmit}
          sx={{ py: 1.5, fontWeight: 600 }}
        >
          Enviar Solicitud
        </Button>

        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          anchorOrigin={{ vertical: "top", horizontal: "right" }}
        >
          <Alert
            onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
            severity={snackbar.severity}
            sx={{ width: "100%" }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>

        <Snackbar
          open={destSnackbar.open}
          autoHideDuration={4000}
          onClose={() => setDestSnackbar((prev) => ({ ...prev, open: false }))}
          anchorOrigin={{ vertical: "top", horizontal: "right" }}
        >
          <Alert
            onClose={() => setDestSnackbar((prev) => ({ ...prev, open: false }))}
            severity={destSnackbar.severity}
            sx={{ width: "100%" }}
          >
            {destSnackbar.message}
          </Alert>
        </Snackbar>
      </Paper>
    </Box>
  );
};

export default FlightRequestForm;
