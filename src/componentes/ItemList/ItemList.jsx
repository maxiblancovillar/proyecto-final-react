import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Item } from "../Item/Item";

export function ItemList({ productos }) {
  // 1 columna en celular, 2 en tablet y 3 en pantallas grandes
  return (
    <Row xs={1} sm={2} lg={3} className="g-4">
      {productos.map((prod) => (
        <Col key={prod.id}>
          <Item {...prod} />
        </Col>
      ))}
    </Row>
  );
}
