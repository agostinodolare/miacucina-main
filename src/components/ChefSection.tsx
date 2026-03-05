import { motion } from "framer-motion";
import chefPortrait from "@/assets/chef-portrait.jpg";

const ChefSection = () => {
  return (
    <section id="chef" className="section-padding bg-background overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-sm">
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
                src={chefPortrait}
                alt="Notre Chef"
                className="w-full h-[500px] md:h-[600px] object-cover"
                loading="lazy"
              />
              {/* Decorative frame */}
              <div className="absolute inset-4 border border-accent/30 rounded-sm pointer-events-none" />
            </div>
            {/* Floating accent */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-xl"
            />
          </motion.div>

          {/* Text */}
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="font-body uppercase tracking-[0.3em] text-accent text-sm mb-4"
            >
              Le Chef
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="section-title mb-2"
            >
              Une Passion
            </motion.h2>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="section-title text-primary mb-6"
            >
              Authentique
            </motion.h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="w-16 h-0.5 bg-accent mb-8 origin-left"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="font-body text-muted-foreground leading-relaxed mb-6"
            >
              Chez Mia Cucina, chaque plat raconte une histoire. Notre chef apporte avec lui
              des années d'expérience acquises dans les plus grandes cuisines italiennes,
              de Naples à Milan.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="font-body text-muted-foreground leading-relaxed mb-8"
            >
              Sa philosophie ? Des ingrédients frais, des recettes transmises de génération
              en génération, et une touche de créativité qui fait de chaque assiette une
              œuvre d'art. Il sélectionne personnellement les meilleurs produits pour vous
              offrir une expérience culinaire inoubliable.
            </motion.p>

            {/* Signature quote */}
            <motion.blockquote
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="border-l-2 border-accent pl-6 py-2"
            >
              <p className="font-heading italic text-lg text-foreground mb-2">
                "La cuisine, c'est l'amour rendu visible."
              </p>
              <footer className="font-body text-sm text-accent uppercase tracking-widest">
                — Chef Hussein Akar, Mia Cucina
              </footer>
            </motion.blockquote>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChefSection;
