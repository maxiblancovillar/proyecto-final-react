import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Container from "react-bootstrap/Container";
import { FaShoppingBag } from "react-icons/fa";

export function Inicio() {
  return (
    <Container className="my-4">
      <Helmet>
        <title>Inicio | EcoBolsas</title>
        <meta
          name="description"
          content="EcoBolsas: bolsas reutilizables de friselina y algodón para tu comercio o emprendimiento."
        />
      </Helmet>

      <h1>¡Bienvenidos a EcoBolsas!</h1>
      <p>
        Bolsas reutilizables para tu comercio o emprendimiento. Elegí el modelo que más te guste y
        hacé tu pedido.
      </p>
      <Link to="/productos" className="btn btn-primary mt-3">
        <FaShoppingBag className="me-1" /> Ver productos
      </Link>
    </Container>
  );
}
