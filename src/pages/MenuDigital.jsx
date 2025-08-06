import calientes from "../assets/images/menu1.jpg"
import frios from "../assets/images/menu2.jpg"
import helados from "../assets/images/menu3.jpg"
import postres from "../assets/images/menu4.jpg"

const menu = [
  {
    title: "Calientes",
    image: calientes,
    items: [
      { name: "Capuccino", prices: ["S/.9.50", "S/.14.00"] },
      { name: "Latte", prices: ["S/.8.00", "S/.12.00"] },
      { name: "Espresso", prices: ["S/.8.00", "—"] },
      { name: "Americano", prices: ["S/.7.50", "S/.11.50"] },
      { name: "Chocolate Caliente", prices: ["S/.12.50", "—"] },
      { name: "Anís, Manzanilla, Té", prices: ["S/.6.50", "—"] },
    ],
  },
  {
    title: "Frios",
    image: frios,
    items: [
      { name: "Espresso Frío ", prices: ["S/.11.50", "S/.13.00"] },
      { name: "Latte Macchiato Helado", prices: ["S/.13.50", "S/.15.00"] },
      { name: "Mocha", prices: ["S/.13.00", "S/.16.50"] },
      { name: "Latte", prices: ["S/.14.90", "S/.16.00"] },
      { name: "Affogato", prices: ["S/.12.50", "S/.15.00"] },
      { name: "Frappe Clásico / Caramelo / Mocca", prices: ["S/.14.00", "S/.19.00"] },
    ],
  },
  {
    title: "Helados",
    image: helados,
    items: [
      { name: "Affogato (Helado de vainilla con espresso caliente y canela)", prices: ["S/.13.50", "S/.16.00"] },
      { name: "Café Glace Clásico (Porción de helado de vainilla con espresso, crema)", prices: ["S/.17.50", "S/.22.00"] },
      { name: "Café Glace Chocolate (Porción de helado de chocolate con espresso, crema)", prices: ["S/.17.50", "S/.22.00"] },
      { name: "Ice Cappuccino Clásico (Batido de espresso con helado de vainilla)", prices: ["S/.17.50", "S/.21.00"] },
      { name: "Frappuccino", prices: ["S/.13.50", "S/.15.00"] },
    ],
  },
  {
    title: "Postres",
    image: postres,
    items: [
      { name: "Tiramisú", prices: ["—", "S/.13.00"] },
      { name: "Chessecake (Fresa o Maracuyá)", prices: ["s/.8.50", "S/.13.00"] },
      { name: "Torta de Chocolate", prices: ["—", "S/.13.00"] },
      { name: "Pye de Maracuyá o Limón", prices: ["S/.6.50", "S/.10.00"] },
      { name: "Brownies", prices: ["s/.5.00", "s/.9.50"] },
      { name: "Croissant Relleno de Pollo o chocolate", prices: ["—", "S/.12.00"] },
    ],
  },
];


const MenuDigital = () => {
  return (
    <div className="bg-[#F7EFE4] font-mono uppercase text-[#3d2c29] py-10 px-6 md:px-32 xl:px-68">
      <h1 className="font-serif text-4xl font-bold text-center border-b  text-[#3d2c29] drop-shadow-xl mb-12">Menú Digital</h1>

      {menu.map((section, index) => (
        <div key={index} className="mb-14 border-b border-[#dccfc2] pb-6">
          <div
            className={`flex flex-col md:flex-row ${
              index % 2 !== 0 ? "md:flex-row-reverse" : ""
            } items-center gap-6`}
          >
            <img
              className="w-60 h-60 rounded-full object-cover border-4 border-[#ccb7a0] shadow-lg"
              src={section.image}
            />

            <div className="overflow-x-auto w-full">
              <h2 className="text-3xl font-semibold mb-4 text-center md:text-left">
                {section.title}
              </h2>
              <table className="w-full text-sm md:text-base text-left">
                <thead>
                  <tr className="border-b border-[#ccb7a0] text-[#6b4c3b]">
                    <th className="py-2 font-semibold">Producto</th>
                    <th className="py-2 text-center font-semibold">S</th>
                    <th className="py-2 text-center font-semibold">M</th>
                  </tr>
                </thead>
                <tbody>
                  {section.items.map((item, i) => (
                    <tr
                      key={i}
                      className="border-t border-[#e2d6c8] hover:bg-[#f1e9df]"
                    >
                      <td className="py-2">{item.name}</td>
                      <td className="py-2 text-center">{item.prices[0]}</td>
                      <td className="py-2 text-center">{item.prices[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MenuDigital;