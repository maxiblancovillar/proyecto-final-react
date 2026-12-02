import { useState } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { FaEye, FaStar, FaRegStar } from "react-icons/fa";

const Tarjeta = styled.div`
  background-color: #ffffff;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 1.5rem;
  height: 100%;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-4px);
  }
`;

const Imagen = styled.img`
  width: 100%;
  height: 160px;
  object-fit: contain;
  margin-bottom: 10px;
`;

// El color cambia según si es favorito (las props con $ no llegan al HTML)
const BotonEstrella = styled.button`
  background: none;
  border: none;
  padding: 0;
  font-size: 1.6rem;
  line-height: 1;
  color: ${(props) => (props.$activa ? "#f5b301" : "#b0b0b0")};
  cursor: pointer;
  transition: transform 0.15s ease;

  &:hover {
    transform: scale(1.2);
  }
`;

export function Item({ id, nombre, precio, stock, imagen }) {
  const [esFavorito, setEsFavorito] = useState(false);

  return (
    <Tarjeta>
      <Imagen src={imagen} alt={nombre} />
      <h5>{nombre}</h5>
      <p className="mb-1">Precio: ${precio}</p>
      <p>Stock disponible: {stock}</p>

      <div className="d-flex justify-content-center align-items-center gap-3">
        <Link to={`/producto/${id}`} className="btn btn-primary btn-sm">
          <FaEye className="me-1" /> Ver detalle
        </Link>

        <BotonEstrella
          type="button"
          $activa={esFavorito}
          onClick={() => setEsFavorito(!esFavorito)}
          title={esFavorito ? "Quitar de favoritos" : "Marcar como favorito"}
        >
          {esFavorito ? <FaStar /> : <FaRegStar />}
        </BotonEstrella>
      </div>
    </Tarjeta>
  );
}
