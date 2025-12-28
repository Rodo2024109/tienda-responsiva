import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { BsCartPlus, BsHeart } from "react-icons/bs";
import { toast } from "react-toastify";
import { useCart } from "./CartContext";

const productos = [
  { id: 1, nombre: "Producto 1", precio: 1500 },
  { id: 2, nombre: "Producto 2", precio: 2300 },
  { id: 3, nombre: "Producto 3", precio: 900 },
  { id: 4, nombre: "Producto 4", precio: 1200 },
];

export default function Productos() {
  const { agregarProducto } = useCart();

  const comprar = (prod) => {
    agregarProducto(prod);
    toast.success(`${prod.nombre} agregado al carrito`);
  };

  return (
    <Container className="mt-4">
      <Row>
        {productos.map((prod) => (
          <Col key={prod.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
            <Card className="h-100 shadow">
              <Card.Body>
                <Card.Title>{prod.nombre}</Card.Title>
                <Card.Text className="fw-bold">${prod.precio}</Card.Text>

                <Button
                  variant="primary"
                  onClick={() => comprar(prod)}
                  className="d-flex align-items-center gap-2"
                >
                  <BsCartPlus size={18} />
                  Comprar
                </Button>

                <Button
                  variant="outline-danger"
                  className="d-flex align-items-center gap-2 mt-2"
                >
                  <BsHeart size={18} />
                  Favorito
                </Button>
                
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
