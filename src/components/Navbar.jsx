import { Link } from "react-router-dom";
import { FaShoppingCart, FaUser } from "react-icons/fa";
import logo from "../assets/images/logo.png";
import BoringAvatar from "boring-avatars";
import {Paths} from "../routes/Routes";
import { useState } from "react";
import CarritoModal from "../pages/CarritoModal";



const Navbar = () => {
  const [mostrarCarrito, setMostrarCarrito] = useState(false);

  return (
    <>
      <nav className="bg-[#D8BA98] text-[#3d2c29] shadow-md px-6 py-4 flex items-center justify-between sticky top-0 z-50">


        <div className="flex items-center gap-3">
          <img src={logo} alt="Logo" className="w-30 h-15 object-contain" />
          <span className="font-bold text-xl">Espresso Coffee</span>
        </div>


        <ul className="hidden md:flex gap-20 text-lg font-medium">
          <li><Link className="hover:text-amber-800" to={Paths.Home}>Home</Link></li>
          <li><Link className="hover:text-amber-800" to={Paths.MenuDigital}>Menu Digital</Link></li>
          <li><Link className="hover:text-amber-800" to={Paths.Productos}>Productos</Link></li>
          <li><Link className="hover:text-amber-800" to={Paths.Ubicanos}>Ubicanos</Link></li>
        </ul>


        <div className="flex items-center gap-6 text-xl">
          <FaShoppingCart
            className="cursor-pointer hover:text-amber-800"
            title="Carrito"
            onClick={() => setMostrarCarrito(true)}
          />
          <Link to={Paths.Login}><FaUser className="cursor-pointer hover:text-amber-800" title="Iniciar Sesión" /></Link>
        </div>
      </nav>

      <CarritoModal isOpen={mostrarCarrito} onClose={() => setMostrarCarrito(false)} />
    </>
  );
};

export default Navbar;
