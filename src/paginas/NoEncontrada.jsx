import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Container from "react-bootstrap/Container";
import { FaHome } from "react-icons/fa";

export function NoEncontrada() {
  return (
    <Container className="my-4">
      <Helmet>
        <title>Página no encontrada | EcoBolsas</title>
        <meta name="description" content="La página que buscás no existe." />
      </Helmet>

      <h2>Página no encontrada</h2>
      <Link to="/" className="btn btn-primary mt-3">
        <FaHome className="me-1" /> Volver al inicio
      </Link>
    </Container>
  );
}
