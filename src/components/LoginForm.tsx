import React from "react";
import type { User } from "../types";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Snackbar,
  Alert,
} from "@mui/material";
import { useLoginForm } from "../hooks/useLoginForm";

interface LoginFormProps {
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
}

const LoginForm: React.FC<LoginFormProps> = ({ setUser }) => {
  const { form, loading, error, handleChange, handleSubmit, setError } = useLoginForm(setUser);

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      height="100vh"
      sx={{
        background: "linear-gradient(135deg, #f0f4f8 0%, #d9e2ec 100%)",
      }}
    >
      <Paper
        elevation={6}
        sx={{
          padding: 5,
          width: 360,
          borderRadius: 4,
          boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
          display: "flex",
          flexDirection: "column",
          gap: 3,
          alignItems: "center",
        }}
      >
        <Typography variant="h4" fontWeight={600} mb={2}>
          Bienvenido
        </Typography>
        <Typography variant="body1" color="text.secondary" mb={3} textAlign="center">
          Ingresa tu usuario y contraseña para continuar
        </Typography>

        <form onSubmit={handleSubmit} style={{ width: "100%", display: "flex", flexDirection: "column", gap: 16 }}>
          <TextField
            label="Nombre de usuario"
            variant="outlined"
            fullWidth
            value={form.username}
            onChange={(e) => handleChange("username", e.target.value)}
            required
          />
          <TextField
            label="Contraseña"
            type="password"
            variant="outlined"
            fullWidth
            value={form.password}
            onChange={(e) => handleChange("password", e.target.value)}
            required
          />

          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            sx={{
              py: 1.5,
              fontWeight: 600,
              fontSize: 16,
              mt: 1,
              "&:hover": { backgroundColor: "#1565c0" },
            }}
            disabled={loading}
          >
            {loading ? "Ingresando..." : "Iniciar Sesión"}
          </Button>
        </form>

        <Snackbar
          open={!!error}
          autoHideDuration={4000}
          onClose={() => setError(null)}
          anchorOrigin={{ vertical: "top", horizontal: "right" }}
        >
          <Alert onClose={() => setError(null)} severity="error" sx={{ width: "100%" }}>
            {error}
          </Alert>
        </Snackbar>
      </Paper>
    </Box>
  );
};

export default LoginForm;
