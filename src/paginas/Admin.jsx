import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import Spinner from "react-bootstrap/Spinner";
import Alert from "react-bootstrap/Alert";
import { toast } from "react-toastify";
import { FaDatabase } from "react-icons/fa";
import { FormularioContainer } from "../componentes/FormularioContainer/FormularioContainer";
import { TablaProductos } from "../componentes/TablaProductos/TablaProductos";
import { ModalConfirmacion } from "../componentes/ModalConfirmacion/ModalConfirmacion";
import {
  obtenerProductos,
  eliminarProducto,
  cargarProductosIniciales,
} from "../firebase/productos";

export function Admin() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const [productoEditando, setProductoEditando] = useState(null);
  const [productoAEliminar, setProductoAEliminar] = useState(null);
  const [eliminando, setEliminando] = useState(false);
  const [cargandoIniciales, setCargandoIniciales] = useState(false);

  useEffect(() => {
    obtenerProductos()
      .then((datos) => setProductos(datos))
      .catch(() => setError("No se pudieron cargar los productos."))
      .finally(() => setCargando(false));
  }, []);

  // Se llama cuando el formulario guarda bien un producto
  const alGuardar = (productoGuardado) => {
    if (productoEditando) {
      setProductos(
        productos.map((prod) => (prod.id === productoGuardado.id ? productoGuardado : prod)),
      );
      setProductoEditando(null);
    } else {
      setProductos([...productos, productoGuardado]);
    }
  };

  const empezarEdicion = (producto) => {
    setProductoEditando(producto);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const confirmarEliminar = async () => {
    setEliminando(true);
    try {
      await eliminarProducto(productoAEliminar.id);
      setProductos(productos.filter((prod) => prod.id !== productoAEliminar.id));
      toast.success("Producto eliminado");
      setProductoAEliminar(null);
    } catch {
      toast.error("No se pudo eliminar el producto.");
    } finally {
      setEliminando(false);
    }
  };

  const cargarIniciales = async () => {
    setCargandoIniciales(true);
    try {
      const creados = await cargarProductosIniciales();
      setProductos(creados);
      toast.success("Productos iniciales cargados");
    } catch {
      toast.error("No se pudieron cargar los productos iniciales.");
    } finally {
      setCargandoIniciales(false);
    }
  };

  return (
    <Container className="my-4">
      <Helmet>
        <title>Panel de gestión | EcoBolsas</title>
        <meta name="description" content="Administrá los productos de EcoBolsas." />
      </Helmet>

      <h2 className="mb-4">Panel de gestión</h2>

      <Row>
        <Col lg={4} className="mb-4">
          {/* La key hace que el formulario se reinicie al cambiar de producto */}
          <FormularioContainer
            key={productoEditando ? productoEditando.id : "nuevo"}
            productoEditando={productoEditando}
            alGuardar={alGuardar}
            alCancelar={() => setProductoEditando(null)}
          />
        </Col>

        <Col lg={8}>
          {cargando && <Spinner animation="border" variant="primary" />}

          {error && <Alert variant="danger">{error}</Alert>}

          {!cargando && !error && productos.length === 0 && (
            <Alert variant="info">
              <p>Todavía no hay productos en la base de datos.</p>
              <Button onClick={cargarIniciales} disabled={cargandoIniciales}>
                {cargandoIniciales ? (
                  <Spinner animation="border" size="sm" className="me-2" />
                ) : (
                  <FaDatabase className="me-1" />
                )}
                Cargar productos iniciales
              </Button>
            </Alert>
          )}

          {!cargando && productos.length > 0 && (
            <TablaProductos
              productos={productos}
              alEditar={empezarEdicion}
              alEliminar={setProductoAEliminar}
            />
          )}
        </Col>
      </Row>

      <ModalConfirmacion
        producto={productoAEliminar}
        eliminando={eliminando}
        alConfirmar={confirmarEliminar}
        alCancelar={() => setProductoAEliminar(null)}
      />
    </Container>
  );
}
