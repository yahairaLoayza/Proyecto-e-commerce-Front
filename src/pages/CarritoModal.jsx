import { useEffect, useState } from "react";
import axios from "axios";
import { FaPlus, FaMinus, FaTrash } from "react-icons/fa";


const API_URL = "https://6892673b447ff4f11fc0301f.mockapi.io/api/v1/carrito";

const CarritoModal = ({ isOpen, onClose }) => {
  const [carrito, setCarrito] = useState([]);

  const fetchCarrito = async () => {
    try {
      const response = await axios.get(API_URL);
      setCarrito(response.data);
      console.log(response)
    } catch (error) {
      console.error("Error al obtener el carrito", error);
    }
  };

  useEffect(() => {
    if (isOpen) fetchCarrito();
  }, [isOpen]);

  const actualizarCantidad = async (id, nuevaCantidad) => {
    try {
      await axios.put(`${API_URL}/${id}`, { cantidad: nuevaCantidad });
      fetchCarrito(); 
    } catch (error) {
      console.error("Error al actualizar cantidad", error);
    }
  };

  const eliminarProducto = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchCarrito();
    } catch (error) {
      console.error("Error al eliminar producto", error);
    }
  };

  const calcularTotal = () => {
    return carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed top-0 right-0 w-full md:w-[600px] h-full bg-white shadow-lg z-50 overflow-y-auto p-6">
      <button onClick={onClose} className="text-xl font-bold mb-4">✖</button>
      <h2 className="text-2xl font-semibold mb-4">Tus Pedidos </h2>

      {carrito.length === 0 ? (
        <p className="text-gray-600">El carrito está vacío.</p>
      ) : (
        <>
          {carrito.map((item) => (
            <div key={item.id} className="flex items-center justify-between mb-6 border-b pb-4">
              <div className="flex items-center gap-4">
                <img src={item.imagen} alt={item.nombre} className="w-16 h-16 rounded object-cover" />
                <div>
                  <h4 className="font-semibold">{item.nombre}</h4>
                  <p className="text-sm text-gray-500">S/ {item.precio}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => actualizarCantidad(item.id, item.cantidad - 1)}
                  disabled={item.cantidad <= 1}
                  className="px-2 py-1 bg-gray-200 rounded">-</button>
                <span>{item.cantidad}</span>
                <button
                  onClick={() => actualizarCantidad(item.id, item.cantidad + 1)}
                  className="px-2 py-1 bg-gray-200 rounded">+</button>
              </div>

              <div className="text-lg font-bold">S/ {(item.precio * item.cantidad).toFixed(2)}</div>

              <button
                onClick={() => eliminarProducto(item.id)}
                className="text-red-500 hover:text-red-700">
                <FaTrash />
              </button>
            </div>
          ))}

          <div className="border-t pt-4 mt-6 flex justify-between items-center">
            <span className="text-xl font-semibold">Total:</span>
            <span className="text-xl font-bold">S/ {calcularTotal().toFixed(2)}</span>
          </div>
        </>
      )}
    </div>
  );
};

export default CarritoModal;