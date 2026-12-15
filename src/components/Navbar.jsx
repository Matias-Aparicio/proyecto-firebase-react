import { Link, NavLink } from "react-router-dom";
import { useCarrito } from "../context/CarritoContext";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { totalUnidades } = useCarrito();
  const { usuario, cerrarSesion } = useAuth();

  const handleLogout = async () => {
    try {
      await cerrarSesion();
    } catch (err) {
      console.error("Error al cerrar sesión:", err);
    }
  };

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        TiendaReact
      </Link>

      <nav className="nav-links" aria-label="Navegación principal">
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/productos">Productos</NavLink>
        <NavLink to="/nosotros">Nosotros</NavLink>
        <NavLink to="/admin">Panel Admin</NavLink>
      </nav>

      <div className="nav-actions">
        <a href="#carrito-panel" className="pill-btn">
          Carrito ({totalUnidades})
        </a>

        {usuario ? (
          <>
            <span className="user-tag">{usuario.email}</span>
            <button type="button" className="btn-secondary" onClick={handleLogout}>
              Salir
            </button>
          </>
        ) : (
          <Link to="/login" className="btn-primary">
            Ingresar
          </Link>
        )}
      </div>
    </header>
  );
}