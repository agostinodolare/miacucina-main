import { motion } from "framer-motion";
import { useState } from "react";
import { Phone, ArrowRight, Navigation } from "lucide-react";
import { toast } from "sonner";

const Reservation = () => {
  const [form, setForm] = useState({ name: "", date: "", guests: "", phone: "", location: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Demande de réservation envoyée ! Nous vous contacterons bientôt.");
    setForm({ name: "", date: "", guests: "", phone: "", location: "" });
  };

  return (
    <section id="reservation" className="section-padding bg-card">
      <div className="max-w-2xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-body uppercase tracking-[0.3em] text-accent text-sm mb-4"
        >
          Réservation
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title mb-4"
        >
          Réservez Votre Table
        </motion.h2>
        <div className="gold-divider mb-6" />
        <p className="section-subtitle mx-auto mb-10">
          Pour une expérience inoubliable, réservez directement en ligne ou appelez-nous.
        </p>

        {/* Phone & Location CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <motion.a
            href="tel:+2250768434142"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-sm font-body text-sm uppercase tracking-widest overflow-hidden shadow-lg shadow-primary/25 transition-shadow hover:shadow-xl hover:shadow-primary/30"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-foreground/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            <Phone size={16} className="relative" />
            <span className="relative">07 68 43 41 42</span>
            <ArrowRight size={14} className="relative group-hover:translate-x-1 transition-transform duration-300" />
          </motion.a>

          <motion.a
            href="https://maps.app.goo.gl/DPsgPnNKgVq8EPdy7"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="group relative inline-flex items-center gap-3 px-8 py-4 border-2 border-accent text-accent rounded-sm font-body text-sm uppercase tracking-widest overflow-hidden transition-all duration-300 hover:bg-accent hover:text-foreground"
          >
            <Navigation size={16} />
            <span>Nous localiser</span>
          </motion.a>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          onSubmit={handleSubmit}
          className="grid gap-5 text-left"
        >
          <div>
            <label className="block font-body text-xs uppercase tracking-widest text-muted-foreground mb-2">
              Nom complet
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 bg-background border border-border rounded-sm font-body text-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all duration-300"
              placeholder="Votre nom"
            />
          </div>

          {/* Location selector */}
          <div>
            <label className="block font-body text-xs uppercase tracking-widest text-muted-foreground mb-2">
              Restaurant
            </label>
            <select
              required
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="w-full px-4 py-3 bg-background border border-border rounded-sm font-body text-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all duration-300"
            >
              <option value="">Choisir un restaurant</option>
              <option value="yopougon">Mia Cucina — Yopougon</option>
              <option value="cocody">Mia Cucina — Cocody Blockhauss</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div>
              <label className="block font-body text-xs uppercase tracking-widest text-muted-foreground mb-2">
                Date
              </label>
              <input
                type="date"
                required
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full px-4 py-3 bg-background border border-border rounded-sm font-body text-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all duration-300"
              />
            </div>
            <div>
              <label className="block font-body text-xs uppercase tracking-widest text-muted-foreground mb-2">
                Personnes
              </label>
              <select
                required
                value={form.guests}
                onChange={(e) => setForm({ ...form, guests: e.target.value })}
                className="w-full px-4 py-3 bg-background border border-border rounded-sm font-body text-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all duration-300"
              >
                <option value="">Sélectionner</option>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? "personne" : "personnes"}</option>
                ))}
                <option value="9+">9+</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block font-body text-xs uppercase tracking-widest text-muted-foreground mb-2">
              Téléphone
            </label>
            <input
              type="tel"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-4 py-3 bg-background border border-border rounded-sm font-body text-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all duration-300"
            />
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.01, y: -1 }}
            whileTap={{ scale: 0.99 }}
            className="group relative mt-2 w-full px-8 py-4 bg-foreground text-primary-foreground font-body uppercase tracking-widest text-sm overflow-hidden rounded-sm transition-shadow hover:shadow-lg"
          >
            <span className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
            <span className="relative group-hover:text-foreground transition-colors duration-300 flex items-center justify-center gap-2">
              Envoyer la demande
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
            </span>
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
};

export default Reservation;
