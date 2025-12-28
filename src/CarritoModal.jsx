import { Modal, Button, ListGroup } from "react-bootstrap";
import { BsPlusLg, BsDashLg, BsTrash } from "react-icons/bs";
import { useCart } from "./CartContext";
import { toast } from "react-toastify";

export default function CarritoModal({ show, handleClose }) {
  const { carrito, aumentarCantidad, disminuirCantidad, eliminarProducto } = useCart();

  const total = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Carrito</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {carrito.length === 0 ? (
          <p className="text-center">El carrito está vacío</p>
        ) : (
          <ListGroup>
            {carrito.map(item => (
              <ListGroup.Item key={item.id}>
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <strong>{item.nombre}</strong>
                    <br />
                    ${item.precio} x {item.cantidad}
                  </div>

                  <div className="d-flex gap-2 align-items-center">
                    <Button
                      variant="outline-primary"
                      size="sm"
                      onClick={() => {
                        aumentarCantidad(item.id);
                        toast.info(`Cantidad aumentada`);
                      }}
                    >
                      <BsPlusLg />
                    </Button>

                    <Button
                      variant="outline-primary"
                      size="sm"
                      onClick={() => {
                        disminuirCantidad(item.id);
                        toast.info(`Cantidad reducida`);
                      }}
                    >
                      <BsDashLg />
                    </Button>

                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => {
                        eliminarProducto(item.id);
                        toast.error(`Producto eliminado`);
                      }}
                    >
                      <BsTrash />
                    </Button>
                  </div>
                </div>
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
      </Modal.Body>

      <Modal.Footer>
        <h5 className="me-auto">Total: ${total}</h5>
        <Button variant="success">Finalizar compra</Button>
      </Modal.Footer>
    </Modal>
  );
}
