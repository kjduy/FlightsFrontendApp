import React from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Paper,
  Button,
  Typography,
  Snackbar,
  Alert,
  CircularProgress,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  type SelectChangeEvent,
} from "@mui/material";
import { STATUS_LABELS, STATUS_COLORS } from "../constants/statusLabels";
import { useOperatorRequests } from "../hooks/useOperatorRequests";

const OperatorRequestsList: React.FC = () => {
  const {
    requests,
    paginatedRequests,
    page,
    rowsPerPage,
    loading,
    errorMsg,
    setErrorMsg,
    handleMarkReserved,
    handleChangePage,
    handleChangeRowsPerPage,
    setFilterStatus,
    filterStatus,
  } = useOperatorRequests();

  const handleStatusChange = (event: SelectChangeEvent) => {
    setFilterStatus(event.target.value);
  };

  if (loading)
    return (
      <Box display="flex" justifyContent="center" mt={6}>
        <CircularProgress size={50} />
      </Box>
    );

  if (!requests.length)
    return (
      <Typography variant="h6" mt={6} align="center" color="text.secondary">
        No hay solicitudes.
      </Typography>
    );

  return (
    <Box mt={4} mx={2}>
      <Typography variant="h4" gutterBottom fontWeight={600}>
        Solicitudes de vuelo
      </Typography>

      <Box mb={2} display="flex" alignItems="center">
        <FormControl size="small" sx={{ minWidth: 200 }}>
          <InputLabel>Filtrar por estado</InputLabel>
          <Select value={filterStatus} label="Filtrar por estado" onChange={handleStatusChange}>
            <MenuItem value="">Todos</MenuItem>
            {Object.keys(STATUS_LABELS).map((status) => (
              <MenuItem key={status} value={status}>
                {STATUS_LABELS[status]}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      <Paper
        sx={{
          borderRadius: 3,
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          overflow: "hidden",
        }}
      >
        <TableContainer>
          <Table>
            <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Dueño</TableCell>
                <TableCell>Destino</TableCell>
                <TableCell>Fecha de Viaje</TableCell>
                <TableCell>Fecha de Creación</TableCell>
                <TableCell>Estado</TableCell>
                <TableCell align="center">Acciones</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {paginatedRequests.map((r) => (
                <TableRow key={r.id} hover>
                  <TableCell>{r.id}</TableCell>
                  <TableCell>{r.owner}</TableCell>
                  <TableCell>{r.destination?.name || "-"}</TableCell>
                  <TableCell>{r.travelDate}</TableCell>
                  <TableCell>{new Date(r.createdAt).toLocaleString()}</TableCell>
                  <TableCell>
                    <Chip
                      label={STATUS_LABELS[r.status] || r.status}
                      color={STATUS_COLORS[r.status] || "default"}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="center">
                    {r.status === "pending" && (
                      <Button
                        variant="contained"
                        color="primary"
                        size="small"
                        onClick={() => handleMarkReserved(r.id.toString())}
                        sx={{ mr: 1, textTransform: "none", fontWeight: 500 }}
                      >
                        Reservar
                      </Button>
                    )}
                    <Button
                      variant="outlined"
                      size="small"
                      component={RouterLink}
                      to={`/operator/requests/${r.id}`}
                      sx={{ textTransform: "none", fontWeight: 500 }}
                    >
                      Detalles
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={paginatedRequests.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          labelRowsPerPage="Filas por página"
          rowsPerPageOptions={[5, 10, 25]}
        />
      </Paper>

      <Snackbar
        open={!!errorMsg}
        autoHideDuration={4000}
        onClose={() => setErrorMsg(null)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert severity="error" onClose={() => setErrorMsg(null)} sx={{ width: "100%" }}>
          {errorMsg}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default OperatorRequestsList;
