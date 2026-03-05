import { motion } from "framer-motion";
import foodBruschetta from "@/assets/food-bruschetta.jpg";
import foodCarbonara from "@/assets/food-carbonara.jpg";
import foodTiramisu from "@/assets/food-tiramisu.jpg";
import foodPizza from "@/assets/food-pizza.jpg";
import foodSaltimbocca from "@/assets/food-saltimbocca.jpg";
import galleryInterior from "@/assets/gallery-interior.jpg";
import foodLasagna from "@/assets/food-lasagna.jpg";
import heroBg from "@/assets/hero-bg.jpg";

const images = [
  { src: foodPizza, alt: "Pizza Margherita au four à bois" },
  { src: galleryInterior, alt: "Salle du restaurant" },
  { src: foodCarbonara, alt: "Spaghetti Carbonara" },
  { src: foodBruschetta, alt: "Bruschetta al Pomodoro" },
  { src: foodTiramisu, alt: "Tiramisù della Casa" },
  { src: foodSaltimbocca, alt: "Saltimbocca alla Romana" },
  { src: foodLasagna, alt: "Lasagne della Nonna" },
  { src: heroBg, alt: "Ambiance du restaurant" },
];

const Gallery = () => {
  return (
    <section id="galerie" className="section-padding bg-background">
      <div className="max-w-6xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-body uppercase tracking-[0.3em] text-accent text-sm mb-4"
        >
          Galerie
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title mb-4"
        >
          Un Festin pour les Yeux
        </motion.h2>
        <div className="gold-divider mb-12" />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className={`group overflow-hidden rounded-sm relative cursor-pointer ${
                i === 0 || i === 5 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover aspect-square group-hover:scale-110 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors duration-500 flex items-end">
                <p className="font-body text-sm text-primary-foreground px-4 py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  {img.alt}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
