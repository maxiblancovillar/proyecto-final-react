import styled from "styled-components";

const Encabezado = styled.header`
  background-color: #8de2d6;
  padding: 10px;
  text-align: center;
  color: white;
`;

const Lema = styled.p`
  margin: 0;
`;

function Header() {
  return (
    <Encabezado>
      <h1>EcoBolsas</h1>
      <Lema>Bolsas de friselina, algodón y papel</Lema>
    </Encabezado>
  );
}
export default Header;
