import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Spinner from "react-bootstrap/Spinner";
import { FaSave, FaTimes } from "react-icons/fa";

// Componente presentacional: solo muestra el formulario.
// Recibe los datos y las funciones por props.
export function FormularioProducto({
  datosForm,
  errores,
  editando,
  imagenActual,
  guardando,
  manejarCambio,
  manejarCambioImagen,
  manejarEnvio,
  alCancelar,
}) {
  return (
    <Form noValidate onSubmit={manejarEnvio} className="text-start border rounded p-3">
      <h4>{editando ? "Editar producto" : "Agregar producto"}</h4>

      <Form.Group className="mb-3" controlId="nombre">
        <Form.Label>Nombre</Form.Label>
        <Form.Control
          type="text"
          name="nombre"
          placeholder="Ej: Bolsa de friselina 30x40"
          value={datosForm.nombre}
          onChange={manejarCambio}
          isInvalid={Boolean(errores.nombre)}
        />
        <Form.Control.Feedback type="invalid">{errores.nombre}</Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3" controlId="precio">
        <Form.Label>Precio ($)</Form.Label>
        <Form.Control
          type="number"
          name="precio"
          placeholder="Ej: 900"
          value={datosForm.precio}
          onChange={manejarCambio}
          isInvalid={Boolean(errores.precio)}
        />
        <Form.Control.Feedback type="invalid">{errores.precio}</Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3" controlId="stock">
        <Form.Label>Stock</Form.Label>
        <Form.Control
          type="number"
          name="stock"
          placeholder="Ej: 500"
          value={datosForm.stock}
          onChange={manejarCambio}
          isInvalid={Boolean(errores.stock)}
        />
        <Form.Control.Feedback type="invalid">{errores.stock}</Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3" controlId="descripcion">
        <Form.Label>Descripción</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          name="descripcion"
          value={datosForm.descripcion}
          onChange={manejarCambio}
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="imagen">
        <Form.Label>Imagen {editando && "(opcional, si querés cambiarla)"}</Form.Label>
        {editando && imagenActual && (
          <div className="mb-2">
            <img src={imagenActual} alt="Imagen actual" width="80" />
          </div>
        )}
        <Form.Control
          type="file"
          accept="image/*"
          onChange={manejarCambioImagen}
          isInvalid={Boolean(errores.imagen)}
        />
        <Form.Control.Feedback type="invalid">{errores.imagen}</Form.Control.Feedback>
      </Form.Group>

      <div className="d-flex gap-2">
        <Button type="submit" variant="primary" disabled={guardando}>
          {guardando ? (
            <Spinner animation="border" size="sm" className="me-2" />
          ) : (
            <FaSave className="me-1" />
          )}
          {guardando ? "Guardando..." : "Guardar"}
        </Button>
        {editando && (
          <Button variant="secondary" onClick={alCancelar} disabled={guardando}>
            <FaTimes className="me-1" /> Cancelar
          </Button>
        )}
      </div>
    </Form>
  );
}
