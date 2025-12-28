import { BsCart } from "react-icons/bs";

export default function CarritoFlotante({ abrirCarrito }) {
  return (
    <div
      onClick={abrirCarrito}
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        width: "60px",
        height: "60px",
        backgroundColor: "#0d6efd",
        borderRadius: "50%",
        boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        cursor: "pointer",
        zIndex: 1000,
      }}
    >
      <BsCart color="white" size={30} />
    </div>
  );
}
