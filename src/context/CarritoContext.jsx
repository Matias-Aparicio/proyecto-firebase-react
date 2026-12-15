import { createContext, useContext, useState } from "react";

const CarritoContext = createContext(null);

export function CarritoProvider({ children }) {
  const [items, setItems] = useState([]);
  const [avisoCarrito, setAvisoCarrito] = useState("");

  const agregarAlCarrito = (producto, cantidad = 1) => {
    const cantidadNum = Number(cantidad);
    const stockMax = Number(producto.stock ?? 0);

    if (!Number.isFinite(cantidadNum) || cantidadNum <= 0) {
      setAvisoCarrito("La cantidad debe ser mayor a 0.");
      return false;
    }

    if (stockMax <= 0) {
      setAvisoCarrito(`"${producto.nombre}" no tiene stock disponible.`);
      return false;
    }

    if (cantidadNum > stockMax) {
      setAvisoCarrito(
        `No puedes agregar ${cantidadNum} unidades; stock disponible: ${stockMax}.`
      );
      return false;
    }

    let seAgrego = false;

    setItems((prev) => {
      const existente = prev.find((item) => item.id === producto.id);
      if (existente) {
        const nuevaCantidad = existente.cantidad + cantidadNum;
        if (nuevaCantidad > stockMax) {
          setAvisoCarrito(
            `Solo puedes tener hasta ${stockMax} unidades de "${producto.nombre}" en el carrito.`
          );
          return prev;
        }
        seAgrego = true;
        setAvisoCarrito(`Se actualizó "${producto.nombre}" en el carrito.`);
        return prev.map((item) =>
          item.id === producto.id ? { ...item, cantidad: nuevaCantidad } : item
        );
      }

      seAgrego = true;
      setAvisoCarrito(`"${producto.nombre}" agregado al carrito.`);
      return [
        ...prev,
        {
          id: producto.id,
          nombre: producto.nombre,
          precio: Number(producto.precio),
          imagen: producto.imagen,
          stock: stockMax,
          cantidad: cantidadNum,
        },
      ];
    });

    return seAgrego;
  };

  const eliminarDelCarrito = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    setAvisoCarrito("Producto eliminado del carrito.");
  };

  const vaciarCarrito = () => {
    setItems([]);
    setAvisoCarrito("El carrito se vació correctamente.");
  };

  const totalUnidades = items.reduce((acc, item) => acc + item.cantidad, 0);
  const subtotal = items.reduce(
    (acc, item) => acc + Number(item.precio) * Number(item.cantidad),
    0
  );

  return (
    <CarritoContext.Provider
      value={{
        items,
        avisoCarrito,
        totalUnidades,
        subtotal,
        agregarAlCarrito,
        eliminarDelCarrito,
        vaciarCarrito,
      }}
    >
      {children}
    </CarritoContext.Provider>
  );
}

export function useCarrito() {
  const ctx = useContext(CarritoContext);
  if (!ctx) {
    throw new Error("useCarrito debe usarse dentro de CarritoProvider");
  }
  return ctx;
}