import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { iniciarSesion, registrarUsuario, usuario } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const destino = location.state?.from || "/admin";

  const [modoRegistro, setModoRegistro] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || password.length < 6) {
      setError("Ingresa un email válido y una contraseña de al menos 6 caracteres.");
      return;
    }

    setEnviando(true);
    try {
      if (modoRegistro) {
        await registrarUsuario(email, password);
      } else {
        await iniciarSesion(email, password);
      }
      navigate(destino, { replace: true });
    } catch (err) {
      setError(err?.message || "No se pudo completar la autenticación.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <section className="auth-box">
      <h1>{modoRegistro ? "Crear Cuenta" : "Iniciar Sesión"}</h1>

      {usuario && (
        <p className="aviso-info">
          Ya tienes sesión iniciada como <strong>{usuario.email}</strong>.
        </p>
      )}

      {error && (
        <p className="alerta-error" role="alert">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="panel-form" noValidate>
        <div className="form-group">
          <label htmlFor="auth-email">Correo electrónico</label>
          <input
            id="auth-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@ejemplo.com"
          />
        </div>

        <div className="form-group">
          <label htmlFor="auth-password">Contraseña</label>
          <input
            id="auth-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Mínimo 6 caracteres"
          />
        </div>

        <button type="submit" className="btn-primary full-width" disabled={enviando}>
          {enviando
            ? "Procesando..."
            : modoRegistro
              ? "Registrarse"
              : "Ingresar"}
        </button>
      </form>

      <button
        type="button"
        className="link-btn"
        onClick={() => {
          setError("");
          setModoRegistro((prev) => !prev);
        }}
      >
        {modoRegistro
          ? "¿Ya tienes cuenta? Inicia sesión"
          : "¿No tienes cuenta? Regístrate"}
      </button>
    </section>
  );
}