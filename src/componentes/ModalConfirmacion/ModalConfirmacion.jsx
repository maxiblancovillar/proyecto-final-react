import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import Spinner from "react-bootstrap/Spinner";
import { FaTrash } from "react-icons/fa";

// Modal para confirmar antes de eliminar un producto
export function ModalConfirmacion({ producto, eliminando, alConfirmar, alCancelar }) {
  return (
    <Modal show={Boolean(producto)} onHide={alCancelar} centered>
      <Modal.Header closeButton>
        <Modal.Title>Eliminar producto</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        ¿Seguro que querés eliminar <strong>{producto?.nombre}</strong>? Esta acción no se puede
        deshacer.
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={alCancelar} disabled={eliminando}>
          Cancelar
        </Button>
        <Button variant="danger" onClick={alConfirmar} disabled={eliminando}>
          {eliminando ? (
            <Spinner animation="border" size="sm" className="me-2" />
          ) : (
            <FaTrash className="me-1" />
          )}
          Eliminar
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
