import videoCafe from "../assets/video/video-cafe.mp4"
import cafe1 from "../assets/images/cafe1.jpg"
import cafe2 from "../assets/images/cafe2.jpg"
import cafe3 from "../assets/images/cafe3.jpg"
import cafe4 from "../assets/images/cafe4.jpg"
import banner from "../assets/images/banner.jpg"
import { Link } from "react-router-dom"
import { Paths } from "../routes/Routes"


const Home = () => {
  return (
    <section className="bg-[#F7EFE4]">
      {/* portada con video */}
      <section className="relative w-full ">
        <div className="absolute flex flex-col items-center justify-center h-full w-full">
          <h2 className="text-2xl md:text-8xl font-serif mb-5">Bienvenido a</h2>
          <p className="text-3xl md:text-6xl font-bold font-script mb-6 italic">Espresso Coffee!!</p>
          <Link className="z-999" to={Paths.Productos}><button as className="bg-[#E2D0BA] text-black px-6 py-2 rounded-lg hover:bg-[#b89c7a]">
            ORDENAR AQUÍ
          </button></Link>
        </div>
        <video
           autoPlay muted loop playsInline className="w-full max-h-150 object-cover"
        >
            <source src={videoCafe}/> 

        </video>
      </section>

      {/* Historia */}
      <section className="py-10 px-6">
        <h2 className="text-3xl font-bold text-center mb-9">Historia 👀</h2>
        <div className="flex w-full justify-evenly">
        <p className="mt-6 text-center max-w-3xl ">
          Nuestra cafetería nació con el propósito de ofrecer un espacio donde las personas puedan disfrutar de un
          café de calidad en un ambiente acogedor. Inspirados en la pasión por el buen café y la hospitalidad, 
          iniciamos este proyecto con la idea de combinar tradición y modernidad en cada taza. Desde nuestros inicios,
          hemos trabajado con proveedores locales para garantizar ingredientes frescos y sostenibles, ofreciendo una 
          experiencia única a nuestros clientes.<br/><br/>Con el tiempo, hemos crecido y evolucionado, incorporando tecnología
          para mejorar la atención y agilizar los pedidos. Nuestro compromiso sigue siendo el mismo: brindar un excelente
          servicio, un ambiente relajante y productos de la más alta calidad.
        </p>
        <div><img className="w-100 h-70 object-cover rounded-xl mt-8 md:mt-0 shadow-lg border-7 border-[#d1bfa9]" src={cafe1}/></div>
        <div><img className="w-100 h-70 object-cover rounded-xl mt-8 md:mt-0 shadow-lg border-7 border-[#d1bfa9]" src={cafe2}/></div>

        </div>
      </section>

      {/* Acerca de nosotros */}
      <section className="py-10 px-6 bg-[#E2D0BA]">
        <h2 className="text-3xl font-bold text-center mb-9">Acerca de Nosotros 🤝</h2>
        <div className="flex w-full justify-evenly">
        <div><img className="w-100 h-70 object-cover rounded-xl mt-8 md:mt-0 shadow-lg border-7 border-[#F7EFE4]" src={cafe3}/></div>
        <div><img className="w-100 h-70 object-cover rounded-xl mt-8 md:mt-0 shadow-lg border-7 border-[#F7EFE4]" src={cafe4}/></div>
        <p className="mt-6  max-w-3xl text-center ">
          Somos una cafetería enfocada en la calidad del café, el buen servicio y la comodidad de nuestros clientes. 
          Creemos que una taza de café no es solo una bebida, sino un momento especial para disfrutar solo o en compañía. 
          Nuestro equipo está comprometido en brindar una experiencia única, desde la selección de granos hasta la preparación de cada bebida.<br/><br/>Nos destacamos
          por innovar en la forma en que las personas disfrutan de su café, integrando herramientas digitales para facilitar los pedidos,
          conocer promociones y mejorar la interacción con nuestros clientes. Queremos que cada visita sea una experiencia memorable y que
          nuestra cafetería se convierta en un punto de encuentro para la comunidad.
        </p>

        </div>
      </section>

      {/* Misión y Visión */}
      <section className="py-10 px-6 m-20">
        <div className="flex w-full justify-evenly">
            <div className="flex flex-col gap-10">
                <h2 className="text-3xl font-bold text-center">Misión 🎯</h2>
                <p className="max-w-180 text-center">
                   Brindar a nuestros clientes una experiencia excepcional a través de café de especialidad, 
                   productos frescos y un ambiente acogedor. Nos esforzamos por innovar en el servicio, integrar 
                   tecnología para mejorar la experiencia del usuario y ofrecer una atención cálida y personalizada.
                </p>
            </div>
            <div className="flex flex-col gap-9">
                <h2 className="text-3xl font-bold text-center">Visión 📌</h2>
                <p className="max-w-180 text-center">
                    Ser la cafetería de referencia en la comunidad, reconocida por su excelencia en el café, 
                    su servicio innovador y su conexión con los clientes. Buscamos expandir nuestra presencia, 
                    ofreciendo nuevas experiencias a través de tecnología y optimización de procesos, sin perder la calidez 
                    y autenticidad que nos caracteriza.
                </p>
            </div>
        </div>
      </section>
      <section className="py-10 px-6 bg-[#E2D0BA]">
        <div className="flex w-full justify-evenly">
          <img className=""
          src={banner}
          />
        </div>
      </section>
    </section>
  );
};

export default Home;
