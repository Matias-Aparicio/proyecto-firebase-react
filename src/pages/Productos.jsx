import ItemListContainer from "../components/ItemListContainer";
import CarritoPanel from "../components/CarritoPanel";

export default function Productos() {
  return (
    <div className="layout-con-carrito">
      <div className="main-col">
        <ItemListContainer
          titulo="Todos los Productos"
          soloOferta={false}
        />
      </div>

      <CarritoPanel />
    </div>
  );
}