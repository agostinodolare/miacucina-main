import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";
import chefIcon from "@/assets/chef-icon.png";

const navLinks = [
  { label: "Accueil", href: "#accueil" },
  { label: "La Carte", href: "#carte" },
  { label: "Réservation", href: "#reservation" },
  { label: "Galerie", href: "#galerie" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-foreground/90 backdrop-blur-md border-b border-foreground/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <a href="#accueil">
            <img src={logo} alt="Mia Cucina" className="h-10" />
          </a>

          {/* Desktop */}
          <ul className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-body text-sm uppercase tracking-widest text-primary-foreground/70 hover:text-accent transition-colors duration-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-primary-foreground relative z-[60]"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu - full screen overlay OUTSIDE nav */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden fixed inset-0 z-[55] bg-foreground flex flex-col items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="mb-6 -mt-8"
            >
              <img
                src={chefIcon}
                alt="Chef"
                className="h-24 w-24 mx-auto brightness-0 invert opacity-60"
                style={{ filter: "brightness(0) invert(1) sepia(1) saturate(5) hue-rotate(10deg)" }}
              />
            </motion.div>
            <ul className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="font-heading text-2xl uppercase tracking-widest text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-12 text-center"
            >
              <p className="font-body text-xs uppercase tracking-[0.2em] text-primary-foreground/40 mb-2">
                Appelez-nous
              </p>
              <a
                href="tel:+2250768434142"
                className="font-heading text-lg text-accent hover:text-accent/80 transition-colors"
              >
                07 68 43 41 42
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
