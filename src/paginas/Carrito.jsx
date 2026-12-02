import { useContext } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Container from "react-bootstrap/Container";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import { FaTrash, FaTrashAlt } from "react-icons/fa";
import { CarritoContext } from "../context/CarritoContext";

export function Carrito() {
  const { carrito, eliminarDelCarrito, vaciarCarrito, totalPrecio } = useContext(CarritoContext);

  return (
    <Container>
      <Helmet>
        <title>Carrito | EcoBolsas</title>
        <meta name="description" content="Revisá los productos de tu carrito de compras." />
      </Helmet>

      {carrito.length === 0 ? (
        <div>
          <h2>Tu carrito está vacío</h2>
          <Link to="/productos" className="btn btn-primary mt-3">
            Ver productos
          </Link>
        </div>
      ) : (
        <div>
          <h2 className="mb-3">Carrito de compras</h2>

          <Table striped responsive className="align-middle">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {carrito.map((prod) => (
                <tr key={prod.id}>
                  <td>{prod.nombre}</td>
                  <td>${prod.precio}</td>
                  <td>{prod.cantidad}</td>
                  <td>${prod.precio * prod.cantidad}</td>
                  <td>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => eliminarDelCarrito(prod.id)}
                      title="Eliminar"
                    >
                      <FaTrash />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          <h4>Total: ${totalPrecio}</h4>

          <Button variant="outline-danger" className="mt-2" onClick={vaciarCarrito}>
            <FaTrashAlt className="me-1" /> Vaciar carrito
          </Button>
        </div>
      )}
    </Container>
  );
}
