import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  IconButton,
  Paper,
  Snackbar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TextField,
  Typography,
} from "@mui/material";
import { Delete, Edit } from "@mui/icons-material";
import { useDestinations } from "../hooks/useDestinations";

const DestinationForm: React.FC = () => {
  const {
    paginatedDestinations,
    destinations,
    message,
    setMessage,
    editing,
    setEditing,
    page,
    rowsPerPage,
    handleChangePage,
    handleChangeRowsPerPage,
    handleCreate,
    handleEditSave,
    handleDelete,
    searchText,
    setSearchText,
  } = useDestinations();

  const [newName, setNewName] = useState("");

  return (
    <Box mt={6} mx="auto" maxWidth={800}>
      <Paper sx={{ p: 4, borderRadius: 3, boxShadow: 3 }}>
        <Typography variant="h4" gutterBottom textAlign="center">
          Gestión de Destinos
        </Typography>

        <Box display="flex" mb={3}>
          <TextField
            label="Buscar destino"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            size="small"
            sx={{ flexGrow: 1, mr: 2 }}
          />
          <TextField
            label="Nuevo destino"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            size="small"
            sx={{ flexGrow: 1, mr: 2 }}
          />
          <Button
            variant="contained"
            color="primary"
            onClick={() => handleCreate(newName)}
            disabled={!newName.trim()}
          >
            Agregar
          </Button>
        </Box>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Nombre</TableCell>
                <TableCell align="right">Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedDestinations.map((dest) => (
                <TableRow key={dest.id} hover>
                  <TableCell>{dest.id}</TableCell>
                  <TableCell>
                    {editing?.id === dest.id ? (
                      <TextField
                        value={editing.name}
                        onChange={(e) =>
                          setEditing({ ...editing, name: e.target.value })
                        }
                        size="small"
                        fullWidth
                      />
                    ) : (
                      dest.name
                    )}
                  </TableCell>
                  <TableCell align="right">
                    {editing?.id === dest.id ? (
                      <>
                        <Button
                          size="small"
                          color="success"
                          variant="contained"
                          onClick={handleEditSave}
                          sx={{ mr: 1 }}
                        >
                          Guardar
                        </Button>
                        <Button
                          size="small"
                          variant="outlined"
                          onClick={() => setEditing(null)}
                        >
                          Cancelar
                        </Button>
                      </>
                    ) : (
                      <>
                        <IconButton
                          color="primary"
                          onClick={() =>
                            setEditing({ id: dest.id, name: dest.name })
                          }
                        >
                          <Edit />
                        </IconButton>
                        <IconButton
                          color="error"
                          onClick={() => handleDelete(dest.id)}
                        >
                          <Delete />
                        </IconButton>
                      </>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <TablePagination
            component="div"
            count={destinations.length}
            page={page}
            onPageChange={handleChangePage}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            rowsPerPageOptions={[5, 10, 25]}
          />
        </TableContainer>
      </Paper>

      <Snackbar
        open={!!message}
        autoHideDuration={3000}
        onClose={() => setMessage(null)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={() => setMessage(null)}
          severity={message?.severity}
          sx={{ width: "100%" }}
        >
          {message?.text}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default DestinationForm;
