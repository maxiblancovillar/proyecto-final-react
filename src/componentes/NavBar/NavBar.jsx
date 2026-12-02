import { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import { FaSignInAlt, FaSignOutAlt, FaUser, FaUserPlus, FaTools } from "react-icons/fa";
import { CartWidget } from "../CartWidget/CartWidget";
import { AuthContext } from "../../context/AuthContext";

export function NavBar() {
  const { usuario, cerrarSesion } = useContext(AuthContext);
  const navegar = useNavigate();

  const salir = async () => {
    await cerrarSesion();
    navegar("/");
  };

  return (
    // collapseOnSelect cierra el menú en el celular al tocar un link
    <Navbar expand="md" bg="primary" variant="dark" collapseOnSelect>
      <Container>
        <Navbar.Brand as={NavLink} to="/">
          EcoBolsas
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="menu-principal" />

        <Navbar.Collapse id="menu-principal">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/" end eventKey="inicio">
              Inicio
            </Nav.Link>
            <Nav.Link as={NavLink} to="/productos" eventKey="productos">
              Productos
            </Nav.Link>
          </Nav>

          <Nav className="align-items-md-center gap-md-2">
            {usuario ? (
              <>
                <Nav.Link as={NavLink} to="/admin" eventKey="admin">
                  <FaTools className="me-1" /> Admin
                </Nav.Link>
                <Nav.Link as={NavLink} to="/perfil" eventKey="perfil">
                  <FaUser className="me-1" /> Perfil
                </Nav.Link>
                <Button variant="outline-light" size="sm" onClick={salir} className="my-2 my-md-0">
                  <FaSignOutAlt className="me-1" /> Salir
                </Button>
              </>
            ) : (
              <>
                <Nav.Link as={NavLink} to="/login" eventKey="login">
                  <FaSignInAlt className="me-1" /> Ingresar
                </Nav.Link>
                <Nav.Link as={NavLink} to="/registro" eventKey="registro">
                  <FaUserPlus className="me-1" /> Registrarse
                </Nav.Link>
              </>
            )}
            <CartWidget />
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
