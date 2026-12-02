import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import Spinner from "react-bootstrap/Spinner";
import { FaUserPlus } from "react-icons/fa";
import { AuthContext } from "../context/AuthContext";
import { mensajeDeError } from "../firebase/errores";

export function Registro() {
  const [datosForm, setDatosForm] = useState({
    nombre: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const { registrar } = useContext(AuthContext);
  const navegar = useNavigate();

  const manejarCambio = (evento) => {
    const { name, value } = evento.target;
    setDatosForm({ ...datosForm, [name]: value });
  };

  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    setError("");

    if (datosForm.nombre.trim() === "") {
      setError("El nombre es obligatorio.");
      return;
    }
    if (datosForm.password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    setCargando(true);
    try {
      await registrar(datosForm.nombre, datosForm.email, datosForm.password);
      navegar("/perfil");
    } catch (error) {
      setError(mensajeDeError(error.code));
    } finally {
      setCargando(false);
    }
  };

  return (
    <Container className="my-4">
      <Helmet>
        <title>Crear cuenta | EcoBolsas</title>
        <meta name="description" content="Creá tu cuenta en EcoBolsas." />
      </Helmet>

      <Row className="justify-content-center">
        <Col sm={10} md={6} lg={4}>
          <h2>Crear cuenta</h2>

          <Form onSubmit={manejarEnvio} className="text-start">
            <Form.Group className="mb-3" controlId="nombre">
              <Form.Label>Nombre</Form.Label>
              <Form.Control
                type="text"
                name="nombre"
                value={datosForm.nombre}
                onChange={manejarCambio}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="email">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={datosForm.email}
                onChange={manejarCambio}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="password">
              <Form.Label>Contraseña (mínimo 6 caracteres)</Form.Label>
              <Form.Control
                type="password"
                name="password"
                value={datosForm.password}
                onChange={manejarCambio}
                required
              />
            </Form.Group>

            {error && <Alert variant="danger">{error}</Alert>}

            <Button type="submit" className="w-100" disabled={cargando}>
              {cargando ? (
                <Spinner animation="border" size="sm" className="me-2" />
              ) : (
                <FaUserPlus className="me-1" />
              )}
              {cargando ? "Creando cuenta..." : "Registrarme"}
            </Button>
          </Form>

          <p className="mt-3">
            ¿Ya tenés cuenta? <Link to="/login">Iniciá sesión</Link>
          </p>
        </Col>
      </Row>
    </Container>
  );
}
