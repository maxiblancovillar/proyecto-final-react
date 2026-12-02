import { useContext } from "react";
import { NavLink } from "react-router-dom";
import Nav from "react-bootstrap/Nav";
import Badge from "react-bootstrap/Badge";
import { FaShoppingCart } from "react-icons/fa";
import { CarritoContext } from "../../context/CarritoContext";

export function CartWidget() {
  const { totalProductos } = useContext(CarritoContext);

  return (
    <Nav.Link as={NavLink} to="/carrito" eventKey="carrito" title="Ver carrito">
      <FaShoppingCart size={20} />{" "}
      <Badge bg="danger" pill>
        {totalProductos}
      </Badge>
    </Nav.Link>
  );
}
