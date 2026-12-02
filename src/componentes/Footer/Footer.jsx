import styled from "styled-components";
import { Directorio } from "../Directorio/Directorio";

const PieDePagina = styled.footer`
  background-color: #8de2d6;
  padding: 10px;
  text-align: center;
  margin-top: 20px;
  color: black;
`;

const Dato = styled.p`
  margin: 0;
`;

function Footer() {
  return (
    <PieDePagina>
      {/* Directorio de contactos al principio del footer */}
      <Directorio />

      <div className="mb-3">
        <h5>EcoBolsas S.R.L.</h5>
        <Dato>Av. Pinguli, Buenos Aires, Argentina</Dato>
        <Dato>Tel: (011) 111111-111111 | contacto@shop.com</Dato>
        <Dato>Lunes a viernes de 9 a 18 hs</Dato>
      </div>

      <Dato>&copy; 2026 - EcoBolsas</Dato>
    </PieDePagina>
  );
}
export default Footer;
