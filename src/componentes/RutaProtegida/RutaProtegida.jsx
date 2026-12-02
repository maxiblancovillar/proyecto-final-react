import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import Spinner from "react-bootstrap/Spinner";
import { AuthContext } from "../../context/AuthContext";

// Si no hay usuario logueado, manda al login
export function RutaProtegida({ children }) {
  const { usuario, cargandoUsuario } = useContext(AuthContext);
  const ubicacion = useLocation();

  if (cargandoUsuario) {
    return <Spinner animation="border" variant="primary" className="my-5" />;
  }

  if (!usuario) {
    // Guardamos a dónde quería ir para volver después del login
    return <Navigate to="/login" state={{ desde: ubicacion.pathname }} replace />;
  }

  return children;
}
