import { useEffect, useState } from "react";
import { actualizarProducto, crearProducto } from "../services/productosService";

const ESTADO_INICIAL = {
  nombre: "",
  precio: "",
  stock: "",
  categoria: "",
  imagen: "",
  oferta: false,
};

function esUrlImagenValida(valor) {
  try {
    const url = new URL(valor.trim());
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export default function ProductoForm({
  productoEditar,
  onCancelarEdicion,
  onGuardadoExitoso,
}) {
  const [form, setForm] = useState(ESTADO_INICIAL);
  const [error, setError] = useState("");
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    if (productoEditar) {
      setForm({
        nombre: productoEditar.nombre || "",
        precio: productoEditar.precio ?? "",
        stock: productoEditar.stock ?? "",
        categoria: productoEditar.categoria || "",
        imagen: productoEditar.imagen || "",
        oferta: Boolean(productoEditar.oferta),
      });
      setError("");
    } else {
      setForm(ESTADO_INICIAL);
    }
  }, [productoEditar]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const nombreLimpio = form.nombre.trim();
    const precioNum = Number(form.precio);
    const stockNum = Number(form.stock);
    const imagenLimpia = form.imagen.trim();

    if (!nombreLimpio) {
      setError("El nombre del producto es obligatorio.");
      return;
    }
    if (!Number.isFinite(precioNum) || precioNum <= 0) {
      setError("El precio debe ser mayor a 0.");
      return;
    }
    if (!Number.isInteger(stockNum) || stockNum < 0) {
      setError("El stock debe ser un número entero igual o mayor a 0.");
      return;
    }
    if (!esUrlImagenValida(imagenLimpia)) {
      setError("Ingresa una URL válida de imagen en la web (http:// o https://).");
      return;
    }

    setGuardando(true);
    try {
      const payload = {
        nombre: nombreLimpio,
        precio: precioNum,
        stock: stockNum,
        categoria: form.categoria.trim() || "General",
        imagen: imagenLimpia,
        oferta: form.oferta,
      };

      if (productoEditar?.id) {
        await actualizarProducto(productoEditar.id, payload);
      } else {
        await crearProducto(payload);
        setForm(ESTADO_INICIAL);
      }

      onGuardadoExitoso?.();
    } catch (err) {
      setError(err?.message || "No se pudo guardar el producto en Firestore.");
    } finally {
      setGuardando(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="panel-form" noValidate>
      <h3>{productoEditar ? "Editar Producto" : "Agregar Nuevo Producto"}</h3>

      {error && (
        <p className="alerta-error" role="alert">
          {error}
        </p>
      )}

      <div className="form-group">
        <label htmlFor="prod-nombre">Nombre *</label>
        <input
          id="prod-nombre"
          name="nombre"
          type="text"
          value={form.nombre}
          onChange={handleChange}
          placeholder="Ej. Auriculares Inalámbricos"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="prod-precio">Precio ($) *</label>
          <input
            id="prod-precio"
            name="precio"
            type="number"
            step="0.01"
            min="0.01"
            value={form.precio}
            onChange={handleChange}
            placeholder="Ej. 45000"
          />
        </div>

        <div className="form-group">
          <label htmlFor="prod-stock">Stock *</label>
          <input
            id="prod-stock"
            name="stock"
            type="number"
            min="0"
            value={form.stock}
            onChange={handleChange}
            placeholder="Ej. 15"
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="prod-categoria">Categoría</label>
        <input
          id="prod-categoria"
          name="categoria"
          type="text"
          value={form.categoria}
          onChange={handleChange}
          placeholder="Ej. Audio, Hogar, Accesorios"
        />
      </div>

      <div className="form-group">
        <label htmlFor="prod-imagen">URL de Imagen Web *</label>
        <input
          id="prod-imagen"
          name="imagen"
          type="url"
          value={form.imagen}
          onChange={handleChange}
          placeholder="https://images.unsplash.com/..."
        />
      </div>

      {esUrlImagenValida(form.imagen) && (
        <div className="preview-box">
          <span>Vista previa:</span>
          <img src={form.imagen.trim()} alt="Vista previa del producto" />
        </div>
      )}

      <label className="checkbox-label">
        <input
          type="checkbox"
          name="oferta"
          checked={form.oferta}
          onChange={handleChange}
        />
        Mostrar en Oferta (Inicio)
      </label>

      <div className="form-actions">
        <button type="submit" className="btn-primary" disabled={guardando}>
          {guardando
            ? "Guardando..."
            : productoEditar
              ? "Guardar Cambios"
              : "Crear Producto"}
        </button>

        {productoEditar && (
          <button
            type="button"
            className="btn-secondary"
            onClick={onCancelarEdicion}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}