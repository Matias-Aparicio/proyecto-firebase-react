import { useEffect, useState } from "react";
import { eliminarProducto, obtenerProductos } from "../services/productosService";

export default function AdminProductos({
  onSeleccionarEditar,
  refreshTrigger = 0,
  onListaCambiada,
}) {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [eliminandoId, setEliminandoId] = useState(null);

  useEffect(() => {
    let activo = true;

    async function cargar() {
      setCargando(true);
      setError("");
      try {
        const data = await obtenerProductos();
        if (activo) setProductos(data);
      } catch (err) {
        if (activo) {
          setError(err?.message || "Error al listar productos.");
        }
      } finally {
        if (activo) setCargando(false);
      }
    }

    cargar();
    return () => {
      activo = false;
    };
  }, [refreshTrigger]);

  const handleEliminar = async (id, nombre) => {
    setEliminandoId(id);
    setError("");
    try {
      await eliminarProducto(id);
      setProductos((prev) => prev.filter((item) => item.id !== id));
      onListaCambiada?.();
    } catch (err) {
      setError(err?.message || `No se pudo eliminar "${nombre}".`);
    } finally {
      setEliminandoId(null);
    }
  };

  return (
    <div className="admin-card">
      <h3>Lista de Productos</h3>

      {cargando && <p className="estado-msg">Cargando listado...</p>}
      {error && (
        <p className="alerta-error" role="alert">
          {error}
        </p>
      )}

      {!cargando && productos.length === 0 && (
        <p className="estado-msg">No hay productos cargados.</p>
      )}

      {!cargando && productos.length > 0 && (
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Imagen</th>
                <th>Nombre</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Oferta</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((prod) => (
                <tr key={prod.id}>
                  <td>
                    <img
                      src={prod.imagen}
                      alt={prod.nombre}
                      className="thumb-sm"
                    />
                  </td>
                  <td>{prod.nombre}</td>
                  <td>${Number(prod.precio).toFixed(2)}</td>
                  <td>{prod.stock}</td>
                  <td>{prod.oferta ? "Sí" : "No"}</td>
                  <td className="acciones-cell">
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => onSeleccionarEditar(prod)}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      className="btn-danger"
                      disabled={eliminandoId === prod.id}
                      onClick={() => handleEliminar(prod.id, prod.nombre)}
                    >
                      {eliminandoId === prod.id ? "Borrando..." : "Eliminar"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}