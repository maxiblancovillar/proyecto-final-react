import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import { FaMinus, FaPlus, FaCartPlus, FaArrowLeft } from "react-icons/fa";
import { CarritoContext } from "../../context/CarritoContext";
import "./ItemDetail.css";

export function ItemDetail({ producto }) {
  const [cantidad, setCantidad] = useState(1);
  const [agregado, setAgregado] = useState(false);

  const { agregarAlCarrito } = useContext(CarritoContext);

  const sumar = () => {
    if (cantidad < producto.stock) {
      setCantidad(cantidad + 1);
    }
  };

  const restar = () => {
    if (cantidad > 1) {
      setCantidad(cantidad - 1);
    }
  };

  const manejarAgregar = () => {
    agregarAlCarrito(producto, cantidad);
    setAgregado(true);
  };

  return (
    <Container className="detalle-producto">
      <Helmet>
        <title>{`${producto.nombre} | EcoBolsas`}</title>
        <meta name="description" content={producto.descripcion || producto.nombre} />
      </Helmet>

      <Row className="align-items-center g-4">
        <Col md={5}>
          <img src={producto.imagen} alt={producto.nombre} className="detalle-imagen" />
        </Col>

        <Col md={7} className="text-start">
          <h2>{producto.nombre}</h2>
          <p>{producto.descripcion}</p>
          <p className="detalle-precio">${producto.precio}</p>
          <p>Stock disponible: {producto.stock}</p>

          {producto.stock > 0 ? (
            <div>
              <div className="d-flex align-items-center gap-3 mb-3">
                <Button variant="outline-primary" size="sm" onClick={restar} title="Restar">
                  <FaMinus />
                </Button>
                <span>{cantidad}</span>
                <Button variant="outline-primary" size="sm" onClick={sumar} title="Sumar">
                  <FaPlus />
                </Button>
              </div>

              <Button onClick={manejarAgregar}>
                <FaCartPlus className="me-1" /> Agregar al carrito
              </Button>
            </div>
          ) : (
            <p className="text-danger">Sin stock</p>
          )}

          {agregado && (
            <p className="text-success mt-2">
              ¡Producto agregado! <Link to="/carrito">Ir al carrito</Link>
            </p>
          )}

          <Link to="/productos" className="btn btn-link px-0 mt-2">
            <FaArrowLeft className="me-1" /> Volver a productos
          </Link>
        </Col>
      </Row>
    </Container>
  );
}
