import { useState } from "react";
import { CarritoContext } from "./CarritoContext";

// Componente que maneja el estado global del carrito
export function CarritoProvider({ children }) {
  const [carrito, setCarrito] = useState([]);

  // Agrega un producto. Si ya estaba en el carrito, le suma la cantidad
  const agregarAlCarrito = (producto, cantidad) => {
    const yaEsta = carrito.find((prod) => prod.id === producto.id);

    if (yaEsta) {
      const carritoActualizado = carrito.map((prod) => {
        if (prod.id === producto.id) {
          return { ...prod, cantidad: prod.cantidad + cantidad };
        }
        return prod;
      });
      setCarrito(carritoActualizado);
    } else {
      setCarrito([...carrito, { ...producto, cantidad: cantidad }]);
    }
  };

  const eliminarDelCarrito = (id) => {
    setCarrito(carrito.filter((prod) => prod.id !== id));
  };

  const vaciarCarrito = () => {
    setCarrito([]);
  };

  // Cantidad total de productos (suma las cantidades de cada uno)
  const totalProductos = carrito.reduce((acum, prod) => acum + prod.cantidad, 0);

  const totalPrecio = carrito.reduce((acum, prod) => acum + prod.precio * prod.cantidad, 0);

  return (
    <CarritoContext.Provider
      value={{
        carrito,
        agregarAlCarrito,
        eliminarDelCarrito,
        vaciarCarrito,
        totalProductos,
        totalPrecio,
      }}
    >
      {children}
    </CarritoContext.Provider>
  );
}
