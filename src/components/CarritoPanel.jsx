import { useState } from "react";
import { useCarrito } from "../context/CarritoContext";
import { obtenerCupones } from "../services/cuponesService";

export default function CarritoPanel() {
  const {
    items,
    avisoCarrito,
    subtotal,
    eliminarDelCarrito,
    vaciarCarrito,
  } = useCarrito();

  const [codigoInput, setCodigoInput] = useState("");
  const [descuentoPorcentaje, setDescuentoPorcentaje] = useState(0);
  const [cuponAplicado, setCuponAplicado] = useState("");
  const [mensajeCupon, setMensajeCupon] = useState("");
  const [validandoCupon, setValidandoCupon] = useState(false);

  const handleAplicarCupon = async (e) => {
    e.preventDefault();
    const limpio = codigoInput.trim().toUpperCase();
    if (!limpio) {
      setMensajeCupon("Ingresa un código de cupón.");
      return;
    }

    setValidandoCupon(true);
    setMensajeCupon("");
    try {
      const lista = await obtenerCupones();
      const encontrado = lista.find(
        (c) => c.codigo?.toUpperCase() === limpio && c.activo !== false
      );
      if (!encontrado) {
        setDescuentoPorcentaje(0);
        setCuponAplicado("");
        setMensajeCupon("Cupón inválido o inactivo.");
      } else {
        setDescuentoPorcentaje(Number(encontrado.descuento) || 0);
        setCuponAplicado(encontrado.codigo);
        setMensajeCupon(
          `Cupón ${encontrado.codigo} aplicado (${encontrado.descuento}% off).`
        );
      }
    } catch {
      setMensajeCupon("Error al validar el cupón.");
    } finally {
      setValidandoCupon(false);
    }
  };

  const montoDescuento = (subtotal * descuentoPorcentaje) / 100;
  const totalFinal = Math.max(0, subtotal - montoDescuento);

  return (
    <aside id="carrito-panel" className="carrito-box">
      <h2>Carrito de Compras</h2>

      {avisoCarrito && <p className="aviso-info">{avisoCarrito}</p>}

      {items.length === 0 ? (
        <p className="estado-msg">Tu carrito está vacío.</p>
      ) : (
        <>
          <ul className="carrito-lista">
            {items.map((item) => (
              <li key={item.id} className="carrito-item">
                <img src={item.imagen} alt={item.nombre} />
                <div className="carrito-item-info">
                  <strong>{item.nombre}</strong>
                  <span>
                    {item.cantidad} x ${Number(item.precio).toFixed(2)} = $
                    {(item.cantidad * item.precio).toFixed(2)}
                  </span>
                </div>
                <button
                  type="button"
                  className="btn-danger"
                  onClick={() => eliminarDelCarrito(item.id)}
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>

          <form onSubmit={handleAplicarCupon} className="cupon-form">
            <label htmlFor="codigo-cupon" className="sr-only">
              Código de cupón
            </label>
            <input
              id="codigo-cupon"
              type="text"
              placeholder="Código de cupón (ej. DESC10)"
              value={codigoInput}
              onChange={(e) => setCodigoInput(e.target.value)}
            />
            <button
              type="submit"
              className="btn-secondary"
              disabled={validandoCupon}
            >
              {validandoCupon ? "Validando..." : "Aplicar"}
            </button>
          </form>

          {mensajeCupon && <p className="aviso-info">{mensajeCupon}</p>}

          <div className="carrito-resumen">
            <p>Subtotal: ${subtotal.toFixed(2)}</p>
            {cuponAplicado && (
              <p>
                Descuento ({cuponAplicado} - {descuentoPorcentaje}%): -$
                {montoDescuento.toFixed(2)}
              </p>
            )}
            <p className="total-final">Total: ${totalFinal.toFixed(2)}</p>
          </div>

          <button
            type="button"
            className="btn-danger full-width"
            onClick={() => {
              setDescuentoPorcentaje(0);
              setCuponAplicado("");
              setMensajeCupon("");
              vaciarCarrito();
            }}
          >
            Vaciar Carrito
          </button>
        </>
      )}
    </aside>
  );
}