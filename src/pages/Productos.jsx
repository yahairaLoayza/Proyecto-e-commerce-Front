import cafecito from "../assets/images/cafecito.png"
import capuccino from "../assets/images/capuccino.png"
import latte from "../assets/images/latte.png"
import espresso from "../assets/images/espresso.png"
import americano from "../assets/images/americano.png"
import chocolate from "../assets/images/chocolate.png"
import te from "../assets/images/te.png"

import espressofrio from "../assets/images/espressofrio.png"
import lattemacchiato from "../assets/images/lattemacchiato.png"
import mocha from "../assets/images/mocha.png"
import lattehelado from "../assets/images/lattehelado.png"
import affogato from "../assets/images/affogato.png"
import frappes from "../assets/images/frappes.png"

import affogatohelado from "../assets/images/affogatohelado.png"
import cafeclasico from "../assets/images/cafeclasico.png"
import cafechocolate from "../assets/images/cafechocolate.png"
import icecappuccino from "../assets/images/icecappuccino.png"
import frappuccino from "../assets/images/frappuccino.png"

import tiramisu from "../assets/images/tiramisu.png"
import fresa from "../assets/images/fresa.png"
import torta from "../assets/images/torta.png"
import pye from "../assets/images/pye.png"
import brownies from "../assets/images/brownies.png"
import croissant from "../assets/images/croissant.png"
import axios from "axios"
import Swal from 'sweetalert2'


const cafesCalientes = [
  {
    nombre: "Capuccino",
    precio: 9.50,
    descripcion: "Café cremoso con leche espumada.",
    imagen: capuccino,
  },
  {
    nombre: "Latte",
    precio: 12.00,
    descripcion: "Café suave con abundante leche tibia.",
    imagen: latte,
  },
  {
    nombre: "Espresso",
    precio: 8.00,
    descripcion: "Café intenso y de sabor concentrado.",
    imagen: espresso,
  },
   {
    nombre: "Americano",
    precio: 7.50,
    descripcion: "Espresso suave rebajado en agua.",
    imagen: americano,
  },
   {
    nombre: "Chocolate Caliente",
    precio: 12.50,
    descripcion: "Bebida dulce a base de cacao.",
    imagen: chocolate,
  },
   {
    nombre: "Té (Anís, Manzanilla)",
    precio: 6.50,
    descripcion: "Infusiones suaves y relajantes.",
    imagen: te,
  },
  
];

const cafesFrios = [
  {
    nombre: "Espresso Frío",
    precio: 11.50,
    descripcion: " Espresso servido con hielo.",
    imagen: espressofrio,
  },
  {
    nombre: "Latte Macchiato Helado",
    precio: 15.00,
    descripcion: "Café frío con leche y hielo.",
    imagen: lattemacchiato,
  },
  {
    nombre: "Mocha",
    precio: 16.50,
    descripcion: "Café frío con leche y chocolate.",
    imagen: mocha,
  },
  {
    nombre: "Latte",
    precio: 16.00,
    descripcion: "Refrescante mezcla de café y leche.",
    imagen: lattehelado,
  },
  {
    nombre: "Affogato",
    precio: 12.50,
    descripcion: "Helado con café espresso frío.",
    imagen: affogato,
  },
  {
    nombre: "Frappes",
    precio: 19.00,
    descripcion: "Café batido con hielo y sabor dulce.",
    imagen: frappes,
  },

];





const cafesHelados = [
  {
    nombre: "Affogato Helado",
    precio: 13.50,
    descripcion: "Helado con espresso caliente y canela.",
    imagen: affogatohelado,
  },
  {
    nombre: "Café Glace Clásico",
    precio: 17.50,
    descripcion: "Helado de vainilla y café.",
    imagen: cafeclasico,
  },
  {
    nombre: "Café Glace Chocolate",
    precio: 17.50,
    descripcion: "Helado de chocolate con café.",
    imagen: cafechocolate,
  },
  {
    nombre: "Ice Cappuccino Clásico",
    precio: 17.50,
    descripcion: "Espresso batido con helado.",
    imagen: icecappuccino,
  },
  {
    nombre: "Frappuccino",
    precio: 15.00,
    descripcion: "Café frío mezclado con hielo dulce.",
    imagen: frappuccino,
  },

];

const postres = [
  {
    nombre: "Tiramisú",
    precio: 13.00,
    descripcion: "Postre frío con café y crema suave.",
    imagen: tiramisu,
  },
  {
    nombre: "Chessecake (Fresa o Maracuya)",
    precio: 8.50,
    descripcion: "Tarta cremosa con fruta encima.",
    imagen: fresa,
  },
  {
    nombre: "Torta de Chocolate",
    precio: 13.00,
    descripcion: "Pastel denso de chocolate suave.",
    imagen: torta,
  },
  {
    nombre: "Pye de Maracuyá o Limón",
    precio: 6.50,
    descripcion: "Postre cítrico con base crocante.",
    imagen: pye,
  },
  {
    nombre: "Brownies",
    precio: 5.00,
    descripcion: "Cuadrado suave y húmedo de cacao.",
    imagen: brownies,
  },
  {
    nombre: "Croissant Relleno de Pollo o Chocolate",
    precio: 12.00,
    descripcion: "Hojaldre con pollo o chocolate.",
    imagen: croissant,
  },

];


function Productos() {

  const agregarAlCarrito = async (producto) => {
  const API_URL = "https://6892673b447ff4f11fc0301f.mockapi.io/api/v1/carrito";

  try {

    const { data } = await axios.get(API_URL);
    const existente = data.find((item) => item.nombre === producto.nombre);

    if (existente) {

      await axios.put(`${API_URL}/${existente.id}`, {
        ...existente,
        cantidad: existente.cantidad + 1,
      });
    } else {

      await axios.post(API_URL, {
        nombre: producto.nombre,
        precio: producto.precio,
        descripcion: producto.descripcion,
        imagen: producto.imagen,
        cantidad: 1,
      });
    }

    Swal.fire({
    title: "Producto Añadido a tu Carrito 🛒",
    icon: "success",
    draggable: true
});
  } catch (error) {
    console.error("Error al agregar al carrito:", error);
  }
};


  return (
    <section className="py-12 px-4 md:px-16 bg-white text-[#3d2c29]">
      <div className="relative z-10 mt-8 bg-[#F8D4B2] rounded-xl shadow-lg p-19">
        <h1 className="mb-5">Espresso Coffee</h1>
        <h2 className="text-6xl font-serif font-bold text-left mb-10">Nuestros Productos 😋</h2>
        <p className="text-amber-950">
          " Descubre lo mejor de nuestra cafetería con sabores únicos e irresistibles. Tu espacio para disfrutar de momentos únicos con cada sorbo."
        </p>
        <div className="absolute -top-35 right-35 z-20">
          <img className="w-150 h-auto drop-shadow-2xl transition-transform ease-in-out transform hover:scale-110"
            src={cafecito} alt="Producto Destacado" />
        </div>
      </div>

      <div className="mt-10">
        <h3 className="text-3xl font-semibold mb-6 border-b-2 border-[#d1bfa9] ">
          Cafés Calientes
        </h3>

        <div className="overflow-x-auto pb-6">
        <div className="flex gap-6 w-max">
          {cafesCalientes.map((producto, index) => (
          <div
            key={index}
            className="bg-[#fef6f0] rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-5 flex flex-col items-center text-center w-[250px] h-[400px] justify-between"
          >
            <img
             className="w-32 h-32 object-contain mb-4 transition-transform transform hover:scale-150"
             src={producto.imagen}
             alt={producto.nombre}
            />
            <h4 className="text-xl font-bold">{producto.nombre}</h4>
            <p className="text-sm text-[#] mt-1 mb-2">S/.{producto.precio}</p>
            <p className="text-sm text-[#] mt-1 mb-2">{producto.descripcion}</p>
            <button
              onClick={() => agregarAlCarrito(producto)}
              className="mt-4 bg-[#b89c7a] text-white px-4 py-2 rounded-full hover:bg-[#E2D0BA] transition"
            >
               Añadir al carrito
            </button>
          </div>
          ))}
        </div>
      </div>
      </div>

            <div className="mt-10">
        <h3 className="text-3xl font-semibold mb-6 border-b-2 border-[#d1bfa9] ">
          Cafés Frios
        </h3>

        <div className="overflow-x-auto pb-6">
        <div className="flex gap-6 w-max">
          {cafesFrios.map((producto, index) => (
          <div
            key={index}
            className="bg-[#fef6f0] rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-5 flex flex-col items-center text-center w-[250px] h-[400px] justify-between"
          >
            <img
             className="w-32 h-32 object-contain mb-4 transition-transform transform hover:scale-150"
             src={producto.imagen}
             alt={producto.nombre}
            />
            <h4 className="text-xl font-bold">{producto.nombre}</h4>
            <p className="text-sm text-[#] mt-1 mb-2">S/.{producto.precio}</p>
            <p className="text-sm text-[#] mt-1 mb-2">{producto.descripcion}</p>
            <button
              onClick={() => agregarAlCarrito(producto)}
              className="mt-4 bg-[#b89c7a] text-white px-4 py-2 rounded-full hover:bg-[#E2D0BA] transition"
            >
               Añadir al carrito
            </button>
          </div>
          ))}
        </div>
      </div>
      </div>

            <div className="mt-10">
        <h3 className="text-3xl font-semibold mb-6 border-b-2 border-[#d1bfa9] ">
          Cafés Helados
        </h3>

        <div className="overflow-x-auto pb-6">
        <div className="flex gap-6 w-max">
          {cafesHelados.map((producto, index) => (
          <div
            key={index}
            className="bg-[#fef6f0] rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-5 flex flex-col items-center text-center w-[250px] h-[400px] justify-between"
          >
            <img
             className="w-32 h-32 object-contain mb-4 transition-transform transform hover:scale-150"
             src={producto.imagen}
             alt={producto.nombre}
            />
            <h4 className="text-xl font-bold">{producto.nombre}</h4>
            <p className="text-sm text-[#] mt-1 mb-2">S/.{producto.precio}</p>
            <p className="text-sm text-[#] mt-1 mb-2">{producto.descripcion}</p>
            <button
              onClick={() => agregarAlCarrito(producto)}
              className="mt-4 bg-[#b89c7a] text-white px-4 py-2 rounded-full hover:bg-[#E2D0BA] transition"
            >
               Añadir al carrito
            </button>
          </div>
          ))}
        </div>
      </div>
      </div>

            <div className="mt-10">
        <h3 className="text-3xl font-semibold mb-6 border-b-2 border-[#d1bfa9] ">
          Postres
        </h3>

      <div className="overflow-x-auto pb-6">
        <div className="flex gap-6 w-max">
          {postres.map((producto, index) => (
          <div
            key={index}
            className="bg-[#fef6f0] rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-5 flex flex-col items-center text-center w-[250px] h-[400px] justify-between"
          >
            <img
             className="w-32 h-32 object-contain mb-4 transition-transform transform hover:scale-150"
             src={producto.imagen}
             alt={producto.nombre}
            />
            <h4 className="text-xl font-bold">{producto.nombre}</h4>
            <p className="text-sm text-[#] mt-1 mb-2">S/.{producto.precio}</p>
            <p className="text-sm text-[#] mt-1 mb-2">{producto.descripcion}</p>
            <button
              onClick={() => agregarAlCarrito(producto)}
              className="mt-4 bg-[#b89c7a] text-white px-4 py-2 rounded-full hover:bg-[#E2D0BA] transition"
            >
               Añadir al carrito
            </button>
          </div>
          ))}
        </div>
      </div>
    </div>
  </section>
  )
}

export default Productos;