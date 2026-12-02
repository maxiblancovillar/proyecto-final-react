import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import { FaSearch } from "react-icons/fa";

export function BarraBusqueda({ busqueda, alCambiar }) {
  return (
    <Row className="justify-content-center mb-4">
      <Col md={8} lg={6}>
        <InputGroup>
          <InputGroup.Text>
            <FaSearch />
          </InputGroup.Text>
          <Form.Control
            type="search"
            placeholder="Buscar por nombre..."
            aria-label="Buscar productos por nombre"
            value={busqueda}
            onChange={(e) => alCambiar(e.target.value)}
          />
        </InputGroup>
      </Col>
    </Row>
  );
}
