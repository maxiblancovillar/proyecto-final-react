import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Container from "react-bootstrap/Container";
import Spinner from "react-bootstrap/Spinner";
import Alert from "react-bootstrap/Alert";
import { ItemList } from "../ItemList/ItemList";
import { BarraBusqueda } from "../BarraBusqueda/BarraBusqueda";
import { Paginador } from "../Paginador/Paginador";
import { obtenerProductos } from "../../firebase/productos";
import "./ItemListContainer.css";

const PRODUCTOS_POR_PAGINA = 6;

export function ItemListContainer({ mensaje }) {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [busqueda, setBusqueda] = useState("");
  const [paginaActual, setPaginaActual] = useState(1);

  useEffect(() => {
    obtenerProductos()
      .then((datos) => setProductos(datos))
      .catch(() => setError("No se pudieron cargar los productos."))
      .finally(() => setCargando(false));
  }, []);

  // Al escribir, volvemos a la primera página
  const cambiarBusqueda = (texto) => {
    setBusqueda(texto);
    setPaginaActual(1);
  };

  const cambiarPagina = (numero) => {
    setPaginaActual(numero);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Solo los que tienen stock y cuyo nombre contiene lo que se escribió
  const productosFiltrados = productos.filter(
    (prod) =>
      prod.stock > 0 && prod.nombre.toLowerCase().includes(busqueda.trim().toLowerCase()),
  );

  // Cortamos la lista para mostrar solo los de la página actual
  const totalPaginas = Math.ceil(productosFiltrados.length / PRODUCTOS_POR_PAGINA);
  const inicio = (paginaActual - 1) * PRODUCTOS_POR_PAGINA;
  const productosPagina = productosFiltrados.slice(inicio, inicio + PRODUCTOS_POR_PAGINA);

  return (
    <Container>
      <Helmet>
        <title>Productos | EcoBolsas</title>
        <meta
          name="description"
          content="Catálogo de bolsas de friselina y algodón de EcoBolsas. Elegí tu modelo y agregalo al carrito."
        />
      </Helmet>

      <h2 className="titulo-mensaje">{mensaje}</h2>

      {cargando && <Spinner animation="border" variant="primary" className="my-5" />}

      {error && <Alert variant="danger">{error}</Alert>}

      {!cargando && !error && (
        <>
          <BarraBusqueda busqueda={busqueda} alCambiar={cambiarBusqueda} />

          {productosFiltrados.length === 0 ? (
            <Alert variant="info">
              {busqueda
                ? `No encontramos productos que coincidan con "${busqueda}".`
                : "Todavía no hay productos cargados."}
            </Alert>
          ) : (
            <>
              <ItemList productos={productosPagina} />
              <Paginador
                paginaActual={paginaActual}
                totalPaginas={totalPaginas}
                alCambiarPagina={cambiarPagina}
              />
            </>
          )}
        </>
      )}
    </Container>
  );
}
