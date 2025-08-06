import logo from '../assets/images/logo.png';
import tienda from '../assets/images/tienda.jpg';


const Ubicanos = () => {
  return (
    <section className="bg-[#FFF6EE] py-20 px-6 md:px-30 text-[#3d2c29] relative overflow-hidden">
      <img className="absolute top-10 right-10 w-32  rotate-12 hidden md:block"
        src={logo}
        alt="Logo cafetería"
      />


      <div className="text-center mb-12">
        <h2 className="text-5xl font-serif font-bold mb-4">Ubícanos 📍</h2>
        <p className="text-lg text-amber-900">
          ¡Ven a disfrutar del mejor café en un ambiente cálido y acogedor!
        </p>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center">

        <div className="space-y-6 text-lg ">
          <div>
            <h3 className="font-bold text-xl mb-1">📍 Dirección</h3>
            <p>Avenida Café #123, Miraflores, Lima - Perú</p>
          </div>
          <div>
            <h3 className="font-bold text-xl mb-1">📞 Teléfono</h3>
            <p>+51 987 654 321</p>
          </div>
          <div>
            <h3 className="font-bold text-xl mb-1">⏰ Horarios</h3>
            <p>Lunes a Domingo: 8:00 AM - 9:00 PM</p>
          </div>

          <a
            href="https://www.google.com/maps/place/Miraflores,+Lima/@-12.1191422,-77.0349045,15z"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="mt-6 bg-[#d1bfa9] text-white px-6 py-2 rounded-full hover:bg-[#b89c7a] transition">
              Ver en Google Maps
            </button>
          </a>
        </div>

        <div className="w-full h-80" >
          <iframe
            title="Mapa Cafetería"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3900.9324188589166!2d-77.03638802414263!3d-12.1191422442474!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c81c1d7aa3f3%3A0xf7ec4ecb38381c1!2sMiraflores%2C%20Lima%2015047!5e0!3m2!1ses-419!2spe!4v1696525342226!5m2!1ses-419!2spe"
            width="100%"
            height="100%"
            className="rounded-xl shadow-lg border-0"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        <div className=" flex-col md:flex-row ">
            <img className="w-50 ml-50 h-auto drop-shadow-xl rounded-3xl bject-cover order-1 md:order-none"
            src={tienda}
            alt="tienda"
            />
        </div>
      </div>
    </section>
  );
};

export default Ubicanos;