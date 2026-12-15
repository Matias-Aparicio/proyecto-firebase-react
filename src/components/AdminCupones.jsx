import { useEffect, useState } from "react";
import {
  crearCupon,
  eliminarCupon,
  obtenerCupones,
} from "../services/cuponesService";

export default function AdminCupones() {
  const [cupones, setCupones] = useState([]);
  const [codigo, setCodigo] = useState("");
  const [descuento, setDescuento] = useState("");
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");

  async function cargarCupones() {
    setCargando(true);
    setError("");
    try {
      const data = await obtenerCupones();
      setCupones(data);
    } catch (err) {
      setError(err?.message || "No se pudieron cargar los cupones.");
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarCupones();
  }, []);

  const handleCrear = async (e) => {
    e.preventDefault();
    setError("");

    const codigoLimpio = codigo.trim().toUpperCase();
    const descNum = Number(descuento);

    if (!codigoLimpio) {
      setError("El código del cupón es obligatorio.");
      return;
    }
    if (!Number.isFinite(descNum) || descNum <= 0 || descNum > 100) {
      setError("El descuento debe estar entre 1 y 100.");
      return;
    }

    setGuardando(true);
    try {
      await crearCupon({ codigo: codigoLimpio, descuento: descNum });
      setCodigo("");
      setDescuento("");
      await cargarCupones();
    } catch (err) {
      setError(err?.message || "No se pudo crear el cupón.");
    } finally {
      setGuardando(false);
    }
  };

  const handleEliminar = async (id) => {
    setError("");
    try {
      await eliminarCupon(id);
      setCupones((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      setError(err?.message || "No se pudo eliminar el cupón.");
    }
  };

  return (
    <div className="admin-card">
      <h3>Gestión de Cupones</h3>

      {error && (
        <p className="alerta-error" role="alert">
          {error}
        </p>
      )}

      <form onSubmit={handleCrear} className="cupon-crear-form" noValidate>
        <input
          type="text"
          placeholder="Código (ej. VERANO15)"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
        />
        <input
          type="number"
          min="1"
          max="100"
          placeholder="% Descuento"
          value={descuento}
          onChange={(e) => setDescuento(e.target.value)}
        />
        <button type="submit" className="btn-primary" disabled={guardando}>
          {guardando ? "Creando..." : "Crear Cupón"}
        </button>
      </form>

      {cargando ? (
        <p className="estado-msg">Cargando cupones...</p>
      ) : cupones.length === 0 ? (
        <p className="estado-msg">No hay cupones creados.</p>
      ) : (
        <ul className="cupon-lista">
          {cupones.map((cupon) => (
            <li key={cupon.id} className="cupon-item">
              <span>
                <strong>{cupon.codigo}</strong> — {cupon.descuento}% de descuento
              </span>
              <button
                type="button"
                className="btn-danger"
                onClick={() => handleEliminar(cupon.id)}
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}