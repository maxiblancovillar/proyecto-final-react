import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Spinner from "react-bootstrap/Spinner";
import { ItemDetail } from "../ItemDetail/ItemDetail";
import { obtenerProducto } from "../../firebase/productos";

export function ItemDetailContainer() {
  // Tomamos el id que viene en la URL: /producto/:id
  const { id } = useParams();

  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    obtenerProducto(id)
      .then((encontrado) => setProducto(encontrado))
      .catch(() => setError("No se pudo cargar el producto."))
      .finally(() => setCargando(false));
  }, [id]);

  if (cargando) {
    return <Spinner animation="border" variant="primary" className="my-5" />;
  }

  if (error) {
    return <p className="alert alert-danger">{error}</p>;
  }

  if (!producto) {
    return <p>No encontramos el producto que buscás.</p>;
  }

  return <ItemDetail producto={producto} />;
}
