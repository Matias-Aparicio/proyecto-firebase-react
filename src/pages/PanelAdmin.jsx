import { useState } from "react";
import ProductoForm from "../components/ProductoForm";
import AdminProductos from "../components/AdminProductos";
import AdminCupones from "../components/AdminCupones";

export default function PanelAdmin() {
  const [productoEditar, setProductoEditar] = useState(null);
  const [refreshProductos, setRefreshProductos] = useState(0);

  const refrescarTodo = () => {
    setProductoEditar(null);
    setRefreshProductos((n) => n + 1);
  };

  return (
    <section className="seccion">
      <h1>Panel de Administración</h1>
      <p className="subtitulo">
        Gestiona productos y cupones en Firestore desde una ruta protegida.
      </p>

      <div className="admin-flex">
        <div className="admin-col">
          <ProductoForm
            productoEditar={productoEditar}
            onCancelarEdicion={() => setProductoEditar(null)}
            onGuardadoExitoso={refrescarTodo}
          />
          <AdminCupones />
        </div>

        <div className="admin-col-wide">
          <AdminProductos
            onSeleccionarEditar={(prod) => setProductoEditar(prod)}
            refreshTrigger={refreshProductos}
            onListaCambiada={refrescarTodo}
          />
        </div>
      </div>
    </section>
  );
}