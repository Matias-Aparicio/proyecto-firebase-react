import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function RutaProtegida({ children }) {
  const { usuario, cargandoAuth } = useAuth();
  const location = useLocation();

  if (cargandoAuth) {
    return <p className="estado-msg">Verificando sesión...</p>;
  }

  if (!usuario) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return children;
}