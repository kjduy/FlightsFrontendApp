import { BrowserRouter, Link, Navigate, Route, Routes } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Button,
  Container,
  CircularProgress,
  Box,
  CssBaseline,
  Typography,
  Stack,
} from "@mui/material";

import LoginForm from "./components/LoginForm";
import FlightRequestForm from "./components/FlightRequestForm";
import DestinationForm from "./components/DestinationForm";
import OperatorRequestsList from "./components/OperatorRequestsList";
import RequestDetail from "./components/RequestDetail";
import { useAuth } from "./hooks/useAuth";
import type { JSX } from "react";

const App: React.FC = () => {
  const { user, setUser, loading, logout } = useAuth();

  if (loading) {
    return (
      <>
        <CssBaseline />
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
          <CircularProgress size={60} />
        </Box>
      </>
    );
  }

  if (!user) return <LoginForm setUser={setUser} />;

  const isAdmin = user.isAdmin;
  const isOperator = !user.isAdmin && user.isOperator;
  const isCustomer = !user.isAdmin && !user.isOperator;

  const renderRoutes = () => {
    if (isAdmin) {
      return (
        <>
          <Route path="/request-flight" element={<FlightRequestForm user={user} />} />
          <Route path="/destinations/new" element={<DestinationForm />} />
          <Route path="/operator/requests" element={<OperatorRequestsList />} />
          <Route path="/operator/requests/:id" element={<RequestDetail />} />
          <Route path="*" element={<Navigate to="/operator/requests" />} />
        </>
      );
    }

    if (isOperator) {
      return (
        <>
          <Route path="/operator/requests" element={<OperatorRequestsList />} />
          <Route path="/operator/requests/:id" element={<RequestDetail />} />
          <Route path="*" element={<Navigate to="/operator/requests" />} />
        </>
      );
    }

    if (isCustomer) {
      return (
        <>
          <Route path="/request-flight" element={<FlightRequestForm user={user} />} />
          <Route path="*" element={<Navigate to="/request-flight" />} />
        </>
      );
    }

    return null;
  };

  const renderNavButtons = () => {
    const buttons: JSX.Element[] = [];

    if (isAdmin) {
      buttons.push(
        <Button key="requests" color="inherit" component={Link} to="/operator/requests">
          Solicitudes
        </Button>,
        <Button key="flight" color="inherit" component={Link} to="/request-flight">
          Solicitar vuelo
        </Button>,
        <Button key="destinations" color="inherit" component={Link} to="/destinations/new">
          Destinos
        </Button>
      );
    }

    if (isOperator) {
      buttons.push(
        <Button key="requests" color="inherit" component={Link} to="/operator/requests">
          Solicitudes
        </Button>
      );
    }

    if (isCustomer) {
      buttons.push(
        <Button key="flight" color="inherit" component={Link} to="/request-flight">
          Solicitar vuelo
        </Button>
      );
    }

    return (
      <Stack direction="row" spacing={2} sx={{ flexGrow: 1 }}>
        {buttons}
        <Button
          key="logout"
          sx={{
            ml: "auto",
            color: "#fff",
            borderColor: "rgba(255,255,255,0.7)",
            "&:hover": {
              backgroundColor: "rgba(255,255,255,0.1)",
            },
          }}
          onClick={logout}
        >
          Cerrar Sesión
        </Button>
      </Stack>
    );
  };

  return (
    <>
      <CssBaseline />
      <BrowserRouter>
        <Box display="flex" flexDirection="column" minHeight="100vh">
          <AppBar position="static" sx={{ backgroundColor: "#1976d2", boxShadow: 3 }}>
            <Toolbar>{renderNavButtons()}</Toolbar>
          </AppBar>

          <Container maxWidth="lg" sx={{ mt: 4, mb: 4, flexGrow: 1 }}>
            <Routes>{renderRoutes()}</Routes>
          </Container>

          <Box
            component="footer"
            sx={{
              py: 3,
              textAlign: "center",
              bgcolor: "#f5f5f5",
              mt: "auto",
            }}
          >
            <Typography variant="body2" color="textSecondary">
              &copy; {new Date().getFullYear()} Mi Aplicación de Vuelos - Kevin Duy
            </Typography>
          </Box>
        </Box>
      </BrowserRouter>
    </>
  );
};

export default App;
