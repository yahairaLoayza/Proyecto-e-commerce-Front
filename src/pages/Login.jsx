import { use, useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import login from "../assets/images/login.jpg";
import { info } from "autoprefixer";
import { useNavigate } from "react-router-dom";
import { Paths } from "../routes/Routes";

const Login = () => {
  const Navigate = useNavigate()
  const api = async (correo, pass) => {
    const data = await fetch('https://dummyjson.com/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
    
    username: correo,
    password: pass,
  })  
  })
  const response = data.json().then(info => {
    Navigate(Paths.Home)
  }).catch(info => {console.log (info)})

}
  const funcionLogin = async(e) => {
    e.preventDefault()
    const formulario = e.currentTarget
    const data = new FormData(formulario)
    const {correo, pass} = Object.fromEntries(data.entries())
    api(correo, pass)
    
  }

  
  

  return (
    <section
      className="min-h-screen bg-cover bg-center flex items-center justify-end pt-60 pr-72 border-4 border-amber-800"
      style={{ backgroundImage: `url(${login})` }}
    >
      <div className="bg-white bg-opacity-90 p-8 rounded-xl shadow-6xl w-full max-w-md mx-4 border-5 border-[#B18E68]">
        <div className="flex justify-center mb-6">
          <FaUserCircle className="text-7xl text-[#B18E68]" />
        </div>

        <h2 className="text-2xl font-bold text-center text-[#3d2c29] mb-6">
          Iniciar Sesión
        </h2>

        <form onSubmit={funcionLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-[#3d2c29]">
              Correo electrónico
            </label>
            <input
              type="text"
              name="correo"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:border-[#D8BA98]"
              placeholder="ejemplo@gmail.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#3d2c29]">
              Contraseña
            </label>
            <input
              type="password"
              name="pass"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:border-[#D8BA98]"
              placeholder="••••••••"
            />
          </div>


          <button
            type="submit"
            className="w-full bg-[#D8BA98] text-white py-2 px-4 rounded-2xl hover:bg-[#B18E68] transition-colors"
          >
            Iniciar Sesión
          </button>
        </form>
      </div>
    </section>
  );
};

export default Login;