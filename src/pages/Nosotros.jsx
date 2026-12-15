import { useEffect, useState } from "react";
import { obtenerEquipo } from "../services/equipoService";

const FOTO_EQUIPO_RESPALDO =
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80";

export default function Nosotros() {
  const [integrantes, setIntegrantes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let activo = true;

    async function cargarEquipo() {
      setCargando(true);
      setError("");
      try {
        const data = await obtenerEquipo();
        if (activo) setIntegrantes(data);
      } catch (err) {
        if (activo) {
          setError(err?.message || "No se pudo cargar la colección equipo.");
        }
      } finally {
        if (activo) setCargando(false);
      }
    }

    cargarEquipo();
    return () => {
      activo = false;
    };
  }, []);

  return (
    <section className="seccion">
      <h1>Nuestro Equipo</h1>
      <p className="subtitulo">
        Integrantes cargados desde la colección <code>equipo</code> en Firestore.
      </p>

      {cargando && (
        <div className="estado-carga" role="status">
          <span className="spinner" aria-hidden="true" />
          <span>Cargando equipo...</span>
        </div>
      )}

      {!cargando && error && (
        <p className="alerta-error" role="alert">
          {error}
        </p>
      )}

      {!cargando && !error && integrantes.length === 0 && (
        <p className="estado-msg">
          Aún no hay registros en la colección <code>equipo</code> de Firestore.
        </p>
      )}

      {!cargando && !error && integrantes.length > 0 && (
        <div className="flex-grid">
          {integrantes.map((persona) => (
            <article key={persona.id} className="card">
              <div className="card-img-wrap">
                <img
                  src={persona.foto || FOTO_EQUIPO_RESPALDO}
                  alt={persona.nombre}
                  loading="lazy"
                />
              </div>
              <div className="card-body">
                <h3>{persona.nombre}</h3>
                <p className="card-cat">{persona.rol}</p>
                <p className="card-bio">{persona.bio}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}