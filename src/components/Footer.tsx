import { MapPin, Clock, Phone, Instagram, Facebook, Navigation } from "lucide-react";

const locations = [
  {
    name: "Mia Cucina Yopougon",
    address: "Yopougon, Abidjan",
    mapLink: "https://maps.app.goo.gl/DPsgPnNKgVq8EPdy7",
  },
  {
    name: "Mia Cucina Cocody",
    address: "Cocody Blockhauss, Abidjan",
    mapLink: "https://maps.app.goo.gl/DPsgPnNKgVq8EPdy7",
  },
];

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground/80">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-20">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-3xl text-primary-foreground mb-1">Mia Cucina</h3>
            <p className="font-body text-xs uppercase tracking-[0.2em] text-accent mb-4">
              Restaurant · Bar · Cave à vin
            </p>
            <p className="font-body text-sm leading-relaxed text-primary-foreground/60">
              Une cuisine italienne authentique préparée avec passion et les meilleurs ingrédients, au cœur d'Abidjan.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="https://www.facebook.com/profile.php?id=100060830390050"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center border border-primary-foreground/20 rounded-full hover:bg-accent hover:border-accent hover:text-foreground transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://www.instagram.com/mia_cucina__/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center border border-primary-foreground/20 rounded-full hover:bg-accent hover:border-accent hover:text-foreground transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Hours + Contact */}
          <div>
            <h4 className="font-heading text-lg text-primary-foreground mb-4 flex items-center gap-2">
              <Clock size={18} className="text-accent" />
              Horaires & Contact
            </h4>
            <ul className="font-body text-sm space-y-2 text-primary-foreground/60 mb-6">
              <li className="flex justify-between">
                <span>Lundi - Vendredi</span>
                <span>11h00 - 23h00</span>
              </li>
              <li className="flex justify-between">
                <span>Samedi</span>
                <span>11h00 - 00h00</span>
              </li>
              <li className="flex justify-between">
                <span>Dimanche</span>
                <span>12h00 - 22h00</span>
              </li>
            </ul>
            <a
              href="tel:+2250768434142"
              className="inline-flex items-center gap-2 font-body text-sm text-accent hover:text-accent/80 transition-colors"
            >
              <Phone size={16} />
              07 68 43 41 42
            </a>
          </div>

          {/* Locations */}
          <div>
            <h4 className="font-heading text-lg text-primary-foreground mb-4 flex items-center gap-2">
              <MapPin size={18} className="text-accent" />
              Nos Restaurants
            </h4>
            <div className="space-y-4">
              {locations.map((loc) => (
                <div key={loc.name}>
                  <p className="font-heading text-sm text-primary-foreground mb-1">{loc.name}</p>
                  <p className="font-body text-xs text-primary-foreground/50 mb-2">{loc.address}, Côte d'Ivoire</p>
                  <a
                    href={loc.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 border border-accent/40 rounded-sm font-body text-xs uppercase tracking-widest text-accent hover:bg-accent hover:text-foreground transition-all duration-300"
                  >
                    <Navigation size={14} />
                    Localisation
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 text-center">
          <p className="font-body text-xs text-primary-foreground/40 uppercase tracking-widest">
            © {new Date().getFullYear()} Mia Cucina — Tous droits réservés · Propulsé par{" "}
            <a href="https://archicode-studio.netlify.app" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent/80 transition-colors">Archicode-Studio</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
