import { useEffect, useState } from "react";
import { obtenerProductos } from "../services/productosService";
import ProductoCard from "./ProductoCard";

export default function ItemListContainer({
  titulo,
  soloOferta = false,
  refreshTrigger = 0,
}) {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let activo = true;

    async function cargar() {
      setCargando(true);
      setError("");
      try {
        const data = await obtenerProductos({ soloOferta });
        if (activo) {
          setProductos(data);
        }
      } catch (err) {
        if (activo) {
          setError(
            err?.message || "No se pudieron cargar los productos desde Firestore."
          );
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    }

    cargar();
    return () => {
      activo = false;
    };
  }, [soloOferta, refreshTrigger]);

  return (
    <section className="seccion">
      <h2>{titulo}</h2>

      {cargando && (
        <div className="estado-carga" role="status">
          <span className="spinner" aria-hidden="true" />
          <span>Cargando productos...</span>
        </div>
      )}

      {!cargando && error && (
        <div className="alerta-error" role="alert">
          {error}
        </div>
      )}

      {!cargando && !error && productos.length === 0 && (
        <p className="estado-msg">
          {soloOferta
            ? "No hay productos en oferta en este momento."
            : "No hay productos registrados todavía."}
        </p>
      )}

      {!cargando && !error && productos.length > 0 && (
        <div className="flex-grid">
          {productos.map((prod) => (
            <ProductoCard key={prod.id} producto={prod} />
          ))}
        </div>
      )}
    </section>
  );
}