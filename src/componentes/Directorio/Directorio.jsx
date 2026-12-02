import { useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { TarjetaContacto } from "../TarjetaContacto/TarjetaContacto";
import "./Directorio.css";

export function Directorio() {
  const [nosotros, setNosotros] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/data/nosotros.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`No se pudo cargar el equipo (HTTP ${res.status})`);
        }
        return res.json();
      })
      .then((data) => setNosotros(data))
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false));
  }, []);

  if (cargando) {
    return <p className="directorio-estado">Cargando equipo...</p>;
  }

  if (error) {
    return (
      <div className="alert alert-danger directorio-estado" role="alert">
        Error: {error}
      </div>
    );
  }

  return (
    <Container as="section" className="directorio">
      <h2>Nuestro equipo</h2>
      <Row xs={1} sm={2} lg={4} className="g-3 mt-1">
        {nosotros.map((persona) => (
          <Col key={persona.id}>
            <TarjetaContacto {...persona} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}
