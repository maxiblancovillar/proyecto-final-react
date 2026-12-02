import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import { FaEdit, FaTrash } from "react-icons/fa";

// Muestra los productos del panel con sus botones de editar y eliminar
export function TablaProductos({ productos, alEditar, alEliminar }) {
  return (
    <Table striped hover responsive className="align-middle">
      <thead>
        <tr>
          <th>Imagen</th>
          <th>Nombre</th>
          <th>Precio</th>
          <th>Stock</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {productos.map((prod) => (
          <tr key={prod.id}>
            <td>
              <img src={prod.imagen} alt={prod.nombre} width="50" />
            </td>
            <td>{prod.nombre}</td>
            <td>${prod.precio}</td>
            <td>{prod.stock}</td>
            <td className="text-nowrap">
              <Button
                variant="outline-primary"
                size="sm"
                className="me-2"
                onClick={() => alEditar(prod)}
              >
                <FaEdit className="me-1" /> Editar
              </Button>
              <Button variant="outline-danger" size="sm" onClick={() => alEliminar(prod)}>
                <FaTrash className="me-1" /> Eliminar
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
