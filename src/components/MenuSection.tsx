import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

// Existing images
import imgCaprese from "@/assets/menu-caprese.jpg";
import imgCarpaccio from "@/assets/menu-carpaccio.jpg";
import imgCarbonara from "@/assets/menu-carbonara.jpg";
import imgLasagna from "@/assets/menu-lasagna.jpg";
import imgRisotto from "@/assets/menu-risotto.jpg";
import imgPenne from "@/assets/menu-penne.jpg";
import imgSaltimbocca from "@/assets/menu-saltimbocca.jpg";
import imgPizzaMargherita from "@/assets/menu-pizza-margherita.jpg";
import imgPizza4Formaggi from "@/assets/menu-pizza-4formaggi.jpg";
import imgOssobuco from "@/assets/menu-ossobuco.jpg";
import imgTiramisu from "@/assets/menu-tiramisu.jpg";
import imgPannacotta from "@/assets/menu-pannacotta.jpg";
import imgCannoli from "@/assets/menu-cannoli.jpg";
import imgAffogato from "@/assets/menu-affogato.jpg";

// New images
import imgCaesarSalad from "@/assets/menu-caesar-salad.jpg";
import imgParmaBurrata from "@/assets/menu-parma-burrata.jpg";
import imgCalamari from "@/assets/menu-calamari.jpg";
import imgMoules from "@/assets/menu-moules.jpg";
import imgLangouste from "@/assets/menu-langouste.jpg";
import imgSaintJacques from "@/assets/menu-saint-jacques.jpg";
import imgArrabbiata from "@/assets/menu-arrabbiata.jpg";
import imgGnocchi from "@/assets/menu-gnocchi.jpg";
import imgPoulet from "@/assets/menu-poulet.jpg";
import imgFiletBoeuf from "@/assets/menu-filet-boeuf.jpg";
import imgAgneau from "@/assets/menu-agneau.jpg";
import imgCoteBoeuf from "@/assets/menu-cote-boeuf.jpg";
import imgSaumon from "@/assets/menu-saumon.jpg";
import imgGambas from "@/assets/menu-gambas.jpg";
import imgBurger from "@/assets/menu-burger.jpg";
import imgFondant from "@/assets/menu-fondant.jpg";
import imgWellington from "@/assets/menu-wellington.jpg";

type MenuItem = {
  name: string;
  price: string;
  image: string;
};

type MenuSubCategory = {
  subtitle?: string;
  items: MenuItem[];
  note?: string;
};

type MenuCategory = {
  title: string;
  subcategories: MenuSubCategory[];
};

const menuData: MenuCategory[] = [
  {
    title: "Entrées",
    subcategories: [
      {
        subtitle: "Entrées Froides (Freddi)",
        items: [
          { name: "Salade Caprese / Vitello Tonnato / Duo di Carpaccio", price: "9 000 F", image: imgCaprese },
          { name: "Carpaccio de Bœuf / Mosaico di Polpo", price: "9 000 F", image: imgCarpaccio },
          { name: "Salade César / Salade de Saumon Fumé", price: "10 000 F", image: imgCaesarSalad },
          { name: "Carpaccio de Saumon Sauvage", price: "12 000 F", image: imgSaumon },
          { name: "Jambon de Parme et Burrata", price: "15 000 F", image: imgParmaBurrata },
        ],
      },
      {
        subtitle: "Entrées Chaudes (Caldi)",
        items: [
          { name: "Salade de poulpes / Calamars frits", price: "7 000 F", image: imgCalamari },
          { name: "Moules marinières", price: "9 000 F", image: imgMoules },
          { name: "Pizze fritte / Crevettes poêlées", price: "10 000 F", image: imgGambas },
          { name: "Langouste à la catalane", price: "12 000 F", image: imgLangouste },
          { name: "Salade de la mer", price: "13 000 F", image: imgCaprese },
          { name: "Duo de Saint Jacques et gambas / Saint Jacques truffée", price: "15 000 F", image: imgSaintJacques },
        ],
      },
    ],
  },
  {
    title: "Pâtes & Risottos",
    subcategories: [
      {
        subtitle: "Pâtes",
        items: [
          { name: "Arrabbiata", price: "7 000 F", image: imgArrabbiata },
          { name: "Carbonara / Amatriciana / Boscaiola / Lasagne / Végétarienne", price: "9 000 F", image: imgCarbonara },
          { name: "Lasagne Miacucina / Tagliatelle champignons crevettes / Gnocchi sorrentina", price: "10 000 F", image: imgLasagna },
          { name: "Penne au saumon", price: "12 000 F", image: imgPenne },
          { name: "Gnocchi 4 fromages / Pâte aux truffes", price: "13 000 F", image: imgGnocchi },
          { name: "Pâte aux truffes et lardons / Fruits de mer / Tagliatelle langouste", price: "15 000 F", image: imgGnocchi },
          { name: "Rigatoni courgettes gambas safran", price: "15 000 F", image: imgPenne },
          { name: "Pâte Saint Jacques et truffes / Linguine aux palourdes (Week-end)", price: "18 000 F", image: imgSaintJacques },
        ],
      },
      {
        subtitle: "Risottos",
        items: [
          { name: "Risotto mascarpone et citron", price: "15 000 F", image: imgRisotto },
          { name: "Risotto Roquefort / Safrans et gambas / Fruits de mer", price: "18 000 F", image: imgRisotto },
          { name: "Risotto Saint Jacques et truffes", price: "22 000 F", image: imgRisotto },
        ],
      },
    ],
  },
  {
    title: "Viandes & Poissons",
    subcategories: [
      {
        subtitle: "Viandes",
        items: [
          { name: "Poulet crème champignons / Brochettes de bœuf", price: "11 000 F", image: imgPoulet },
          { name: "Côte de porc échine", price: "12 000 F", image: imgSaltimbocca },
          { name: "Filet de bœuf", price: "13 000 F", image: imgFiletBoeuf },
          { name: "Steak valtellinese / Osso Buco / Confit de canard", price: "15 000 F", image: imgOssobuco },
          { name: "Souris d'agneau", price: "17 000 F", image: imgAgneau },
          { name: "Filet de bœuf Wellington", price: "18 000 F", image: imgWellington },
          { name: "Côte de veau Charolais / Filet de bœuf Argentine", price: "19 000 F", image: imgFiletBoeuf },
          { name: "Jarret de porc rôti (2 pers.)", price: "20 000 F", image: imgSaltimbocca },
          { name: "Côte de bœuf à la plancha", price: "21 000 F", image: imgCoteBoeuf },
          { name: "Entrecôte Hollande aux échalotes", price: "22 000 F", image: imgCoteBoeuf },
          { name: "Carré d'agneau", price: "23 000 F", image: imgAgneau },
          { name: "T-Bone (500g) / Magret de canard", price: "25 000 F", image: imgCoteBoeuf },
        ],
      },
      {
        subtitle: "Poissons",
        items: [
          { name: "Calamars grillés", price: "11 000 F", image: imgCalamari },
          { name: "Poulpe poêlé / Sole meunière", price: "12 000 F", image: imgCalamari },
          { name: "Capitaine provençal", price: "13 000 F", image: imgSaumon },
          { name: "Filet de mérou deux poivres / Fritto Misto", price: "15 000 F", image: imgSaumon },
          { name: "Pavé de saumon à la crème", price: "17 000 F", image: imgSaumon },
          { name: "Dos de dorade aux fruits de mer", price: "18 000 F", image: imgSaumon },
          { name: "Gambas Cameron / Langouste grillée", price: "20 000 F", image: imgGambas },
        ],
      },
    ],
  },
  {
    title: "Pizzas & Burgers",
    subcategories: [
      {
        subtitle: "Pizzas Classiques & Spéciales",
        items: [
          { name: "Margherita", price: "7 000 F", image: imgPizzaMargherita },
          { name: "Prosciutto", price: "8 000 F", image: imgPizzaMargherita },
          { name: "Veggie / Diavola / Bolognese / Regina / Calzone Lico", price: "9 000 F", image: imgPizzaMargherita },
          { name: "Calabrese / Napoli / Capricciosa / Gamberi / Tonno / Pepperoni / Fermière / Pancetta / Calzone Farcito / 4 Saisons", price: "10 000 F", image: imgPizza4Formaggi },
          { name: "4 Fromages / Fruits de mer / Saumon / Parma", price: "13 000 F", image: imgPizza4Formaggi },
          { name: "Miacucina / Aux Truffes", price: "14 000 F", image: imgPizza4Formaggi },
          { name: "Truffes et Lardons", price: "15 000 F", image: imgPizza4Formaggi },
        ],
      },
      {
        subtitle: "Burgers & Paninis",
        items: [
          { name: "Panini Jambon", price: "4 000 F", image: imgBurger },
          { name: "Panini Poulet", price: "5 000 F", image: imgBurger },
          { name: "Burger Crispy / Cheeseburger", price: "6 000 F", image: imgBurger },
          { name: "Big Burger", price: "8 000 F", image: imgBurger },
        ],
      },
    ],
  },
  {
    title: "Desserts & Extras",
    subcategories: [
      {
        subtitle: "Accompagnements",
        items: [
          { name: "Frites, Purée, Alloco, etc. (inclus ou supplément)", price: "2 000 F", image: imgCannoli },
          { name: "Gratin Dauphinois", price: "3 000 F", image: imgCannoli },
          { name: "Gratin d'épinards", price: "5 000 F", image: imgCannoli },
        ],
      },
      {
        subtitle: "Sauces Extra",
        items: [
          { name: "Poivres / Champignons / Crème / Roquefort", price: "2 000 F", image: imgAffogato },
        ],
      },
      {
        subtitle: "Desserts",
        items: [
          { name: "Glace", price: "2 000 F", image: imgAffogato },
          { name: "Tiramisù / Panna Cotta", price: "4 000 F", image: imgTiramisu },
          { name: "Fondant au chocolat / Crème Catalane", price: "6 000 F", image: imgFondant },
        ],
      },
      {
        subtitle: "Menu Enfant",
        items: [
          { name: "Menu Enfant (plat + dessert)", price: "7 000 – 8 000 F", image: imgPannacotta },
        ],
      },
    ],
  },
];

const categories = menuData.map((c) => c.title);

const MenuSection = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="carte" className="section-padding bg-card">
      <div className="max-w-5xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-body uppercase tracking-[0.3em] text-accent text-sm mb-4"
        >
          Notre Carte
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title mb-4"
        >
          La Cucina Italiana
        </motion.h2>
        <div className="gold-divider mb-12" />

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat, i) => (
            <motion.button
              key={cat}
              onClick={() => setActive(i)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className={`relative px-4 py-2 font-body text-[10px] sm:text-sm uppercase tracking-widest transition-colors duration-300 rounded-sm overflow-hidden ${
                active === i
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                  : "bg-transparent text-muted-foreground hover:text-foreground border border-border"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Menu items */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="space-y-8"
          >
            {menuData[active].subcategories.map((sub, si) => (
              <motion.div
                key={sub.subtitle || si}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: si * 0.1 }}
              >
                {sub.subtitle && (
                  <h3 className="font-heading text-lg sm:text-xl text-accent mb-4 text-left border-b border-accent/20 pb-2">
                    {sub.subtitle}
                  </h3>
                )}
                <div className="space-y-1">
                  {sub.items.map((item, i) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: si * 0.1 + i * 0.03 }}
                      className="flex items-center gap-3 py-2 px-3 rounded-sm hover:bg-background/60 transition-colors duration-200 text-left group"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="w-11 h-11 sm:w-14 sm:h-14 rounded-full object-cover flex-shrink-0 border-2 border-accent/30 group-hover:border-accent transition-colors duration-200"
                      />
                      <span className="font-body text-sm sm:text-base text-foreground group-hover:text-accent transition-colors duration-200 leading-snug flex-1">
                        {item.name}
                      </span>
                      <span className="font-heading text-sm sm:text-base text-primary font-semibold whitespace-nowrap">
                        {item.price}
                      </span>
                    </motion.div>
                  ))}
                </div>
                {sub.note && (
                  <p className="font-body text-xs text-muted-foreground mt-2 text-left italic">
                    {sub.note}
                  </p>
                )}
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default MenuSection;
