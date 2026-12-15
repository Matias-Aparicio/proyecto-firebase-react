import ItemListContainer from "../components/ItemListContainer";
import CarritoPanel from "../components/CarritoPanel";

export default function Inicio() {
  return (
    <div className="layout-con-carrito">
      <div className="main-col">
        <section className="hero">
          <h1>Productos en Oferta</h1>
          <p>Seleccionados directamente desde Firestore con el filtro de oferta.</p>
        </section>

        <ItemListContainer
          titulo="Ofertas Destacadas"
          soloOferta={true}
        />
      </div>

      <CarritoPanel />
    </div>
  );
}