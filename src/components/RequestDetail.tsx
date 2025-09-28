import React from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  CircularProgress,
  Snackbar,
  Alert,
  TextField,
  Divider,
  Chip,
} from "@mui/material";
import { STATUS_LABELS, STATUS_COLORS } from "../constants/statusLabels";
import { useRequestDetail } from "../hooks/useRequestDetail";

const RequestDetail: React.FC = () => {
  const { req, loading, notes, setNotes, message, setMessage, handleAction } =
    useRequestDetail();

  if (loading)
    return (
      <Box display="flex" justifyContent="center" mt={6}>
        <CircularProgress size={50} />
      </Box>
    );

  if (!req)
    return (
      <Typography variant="h6" align="center" mt={6}>
        Solicitud no encontrada
      </Typography>
    );

  return (
    <Box mt={4} mx="auto" maxWidth={600}>
      <Paper sx={{ p: 4, borderRadius: 3, boxShadow: 3 }}>
        <Typography variant="h5" gutterBottom fontWeight="bold">
          Solicitud #{req.id}
        </Typography>

        <Divider sx={{ mb: 2 }} />

        <Box mb={2}>
          <Typography>
            <strong>Dueño:</strong> {req.owner}
          </Typography>
          <Typography>
            <strong>Destino:</strong> {req.destination?.name || "-"}
          </Typography>
          <Typography>
            <strong>Fecha de viaje:</strong> {req.travelDate}
          </Typography>
          <Typography>
            <strong>Fecha de creación:</strong>{" "}
            {new Date(req.createdAt).toLocaleString()}
          </Typography>
          <Typography sx={{ mt: 1 }}>
            <strong>Estado:</strong>{" "}
            <Chip
              label={STATUS_LABELS[req.status] || req.status}
              color={STATUS_COLORS[req.status] || "default"}
              size="small"
              sx={{ fontWeight: "bold" }}
            />
          </Typography>
        </Box>

        <TextField
          label="Detalle del operador"
          fullWidth
          multiline
          minRows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          sx={{ mt: 2, mb: 3 }}
          disabled={req.status !== "pending"}
        />

        {req.status === "pending" && (
          <Box display="flex" justifyContent="flex-end" gap={2}>
            <Button
              variant="contained"
              color="success"
              onClick={() => handleAction("reserve")}
            >
              Marcar como reservado
            </Button>
            <Button
              variant="outlined"
              color="error"
              onClick={() => handleAction("reject")}
            >
              Rechazar
            </Button>
          </Box>
        )}
      </Paper>

      <Snackbar
        open={!!message}
        autoHideDuration={4000}
        onClose={() => setMessage(null)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          severity={message?.severity}
          onClose={() => setMessage(null)}
          sx={{ width: "100%" }}
        >
          {message?.text}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default RequestDetail;
