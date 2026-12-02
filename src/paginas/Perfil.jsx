import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { FaSignOutAlt, FaUserCircle } from "react-icons/fa";
import { AuthContext } from "../context/AuthContext";

export function Perfil() {
  const { usuario, cerrarSesion } = useContext(AuthContext);
  const navegar = useNavigate();

  const salir = async () => {
    await cerrarSesion();
    navegar("/");
  };

  return (
    <Container className="my-4">
      <Helmet>
        <title>Mi perfil | EcoBolsas</title>
        <meta name="description" content="Datos de tu cuenta en EcoBolsas." />
      </Helmet>

      <Row className="justify-content-center">
        <Col sm={10} md={6} lg={5}>
          <h2>Mi perfil</h2>

          <Card className="p-3">
            <FaUserCircle size={64} className="mx-auto mb-3 text-primary" />
            <p>
              <strong>Nombre:</strong> {usuario.nombre || "Sin nombre"}
            </p>
            <p className="mb-0">
              <strong>Email:</strong> {usuario.email}
            </p>
          </Card>

          <Button variant="outline-danger" className="mt-3" onClick={salir}>
            <FaSignOutAlt className="me-1" /> Cerrar sesión
          </Button>
        </Col>
      </Row>
    </Container>
  );
}
