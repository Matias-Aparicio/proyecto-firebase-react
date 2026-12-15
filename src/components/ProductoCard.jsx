import { useState } from "react";
import { useCarrito } from "../context/CarritoContext";

const IMAGEN_RESPALDO =
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80";

export default function ProductoCard({ producto }) {
  const { agregarAlCarrito } = useCarrito();
  const [cantidad, setCantidad] = useState(1);
  const [errorLocal, setErrorLocal] = useState("");
  const [srcImagen, setSrcImagen] = useState(producto.imagen || IMAGEN_RESPALDO);

  const stockDisponible = Number(producto.stock ?? 0);

  const handleAgregar = () => {
    const cantNum = Number(cantidad);
    if (!Number.isFinite(cantNum) || cantNum < 1) {
      setErrorLocal("Ingresa una cantidad válida (mínimo 1).");
      return;
    }
    if (cantNum > stockDisponible) {
      setErrorLocal(`Máximo disponible: ${stockDisponible} unidades.`);
      return;
    }

    setErrorLocal("");
    agregarAlCarrito(producto, cantNum);
  };

  return (
    <article className="card">
      <div className="card-img-wrap">
        <img
          src={srcImagen}
          alt={producto.nombre}
          loading="lazy"
          onError={() => setSrcImagen(IMAGEN_RESPALDO)}
        />
        {producto.oferta && <span className="badge-oferta">Oferta</span>}
      </div>

      <div className="card-body">
        <span className="card-cat">{producto.categoria || "General"}</span>
        <h3>{producto.nombre}</h3>
        <p className="card-precio">${Number(producto.precio).toFixed(2)}</p>
        <p className="card-stock">Stock disponible: {stockDisponible}</p>

        <div className="card-controls">
          <label htmlFor={`cant-${producto.id}`} className="sr-only">
            Cantidad
          </label>
          <input
            id={`cant-${producto.id}`}
            type="number"
            min="1"
            max={stockDisponible > 0 ? stockDisponible : 1}
            value={cantidad}
            disabled={stockDisponible <= 0}
            onChange={(e) => setCantidad(e.target.value)}
            className="input-cant"
          />
          <button
            type="button"
            className="btn-primary"
            disabled={stockDisponible <= 0}
            onClick={handleAgregar}
          >
            {stockDisponible > 0 ? "Agregar" : "Sin stock"}
          </button>
        </div>

        {errorLocal && <p className="msg-error">{errorLocal}</p>}
      </div>
    </article>
  );
}