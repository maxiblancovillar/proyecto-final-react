import { useState, useContext } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import Spinner from "react-bootstrap/Spinner";
import { FaSignInAlt } from "react-icons/fa";
import { AuthContext } from "../context/AuthContext";
import { mensajeDeError } from "../firebase/errores";

export function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const { iniciarSesion } = useContext(AuthContext);
  const navegar = useNavigate();
  const ubicacion = useLocation();

  // Si venía de una ruta protegida, vuelve ahí. Si no, va al perfil
  const destino = ubicacion.state?.desde || "/perfil";

  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    setError("");
    setCargando(true);

    try {
      await iniciarSesion(email, password);
      navegar(destino, { replace: true });
    } catch (error) {
      setError(mensajeDeError(error.code));
    } finally {
      setCargando(false);
    }
  };

  return (
    <Container className="my-4">
      <Helmet>
        <title>Iniciar sesión | EcoBolsas</title>
        <meta name="description" content="Ingresá a tu cuenta de EcoBolsas." />
      </Helmet>

      <Row className="justify-content-center">
        <Col sm={10} md={6} lg={4}>
          <h2>Iniciar sesión</h2>

          <Form onSubmit={manejarEnvio} className="text-start">
            <Form.Group className="mb-3" controlId="email">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="password">
              <Form.Label>Contraseña</Form.Label>
              <Form.Control
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </Form.Group>

            {error && <Alert variant="danger">{error}</Alert>}

            <Button type="submit" className="w-100" disabled={cargando}>
              {cargando ? (
                <Spinner animation="border" size="sm" className="me-2" />
              ) : (
                <FaSignInAlt className="me-1" />
              )}
              {cargando ? "Ingresando..." : "Ingresar"}
            </Button>
          </Form>

          <p className="mt-3">
            ¿No tenés cuenta? <Link to="/registro">Registrate</Link>
          </p>
        </Col>
      </Row>
    </Container>
  );
}
