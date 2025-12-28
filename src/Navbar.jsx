import { Navbar, Container, Nav, Badge } from "react-bootstrap";
import { BsCart } from "react-icons/bs";

export default function NavBar({ abrirCarrito, cantidad }) {
  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand>Mi Tienda</Navbar.Brand>

        <Nav className="ms-auto">
          <Nav.Link onClick={abrirCarrito} className="position-relative">
            <BsCart size={28} />

            {cantidad > 0 && (
              <Badge
                bg="danger"
                pill
                className="position-absolute top-0 start-100 translate-middle"
              >
                {cantidad}
              </Badge>
            )}
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}
