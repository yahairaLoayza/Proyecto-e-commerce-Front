import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "https://6892673b447ff4f11fc0301f.mockapi.io/api/v1/carrito";

const Carrito = () => {
  const [carrito, setCarrito] = useState([]);


  const fetchCarrito = async () => {
    const res = await axios.get(API_URL);
    setCarrito(res.data);
  };

  const aumentarCantidad = async (producto) => {
    await axios.put(`${API_URL}/${producto.id}`, {
      ...producto,
      cantidad: producto.cantidad + 1,
    });
    fetchCarrito();
  };

  const disminuirCantidad = async (producto) => {
    if (producto.cantidad > 1) {
      await axios.put(`${API_URL}/${producto.id}`, {
        ...producto,
        cantidad: producto.cantidad - 1,
      });
      fetchCarrito();
    }
  };


  const eliminarProducto = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchCarrito();
  };

  useEffect(() => {
    fetchCarrito();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6">Carrito de Compras</h2>

      {carrito.length === 0 ? (
        <p>Tu carrito está vacío.</p>
      ) : (
        carrito.map((producto) => (
          <div
            key={producto.id}
            className="flex items-center justify-between bg-[#fef6f0] p-4 rounded-lg mb-4"
          >
            <div className="flex items-center gap-4">
              <img
                src={producto.imagen}
                alt={producto.nombre}
                className="w-16 h-16 object-contain"
              />
              <div>
                <h4 className="font-bold">{producto.nombre}</h4>
                <p>S/ {producto.precio}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => disminuirCantidad(producto)}
                className="px-2 py-1 bg-gray-300 rounded"
              >
                -
              </button>
              <span>{producto.cantidad}</span>
              <button
                onClick={() => aumentarCantidad(producto)}
                className="px-2 py-1 bg-gray-300 rounded"
              >
                +
              </button>
            </div>

            <button
              onClick={() => eliminarProducto(producto.id)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Eliminar
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default Carrito;
