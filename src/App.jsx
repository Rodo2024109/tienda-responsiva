import { useState } from "react";
import { ToastContainer } from "react-toastify";
import Navbar from "./Navbar";
import Productos from "./Productos";
import CarritoModal from "./CarritoModal";
import CarritoFlotante from "./CarritoFlotante";
import { useCart } from "./CartContext";

export default function App() {
  const [show, setShow] = useState(false);
  const { carrito } = useCart();

  return (
    <>
      <Navbar 
        abrirCarrito={() => setShow(true)} 
        cantidad={carrito.length}
      />

      <Productos />

      <CarritoFlotante abrirCarrito={() => setShow(true)} />

      <CarritoModal 
        show={show} 
        handleClose={() => setShow(false)} 
      />

      <ToastContainer autoClose={2000} />
    </>
  );
}
