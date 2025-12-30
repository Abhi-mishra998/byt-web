import { motion } from "framer-motion";

const logos = [
  { name: "Enterprise 1", placeholder: "E1" },
  { name: "Enterprise 2", placeholder: "E2" },
  { name: "Enterprise 3", placeholder: "E3" },
  { name: "Enterprise 4", placeholder: "E4" },
  { name: "Enterprise 5", placeholder: "E5" },
];

export const TrustStrip = () => {
  return (
    <section className="py-16 bg-card border-y border-border">
      <div className="section-container">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-muted-foreground text-sm uppercase tracking-wider mb-12"
        >
          Trusted by leading enterprises across industries
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-8 md:gap-16"
        >
          {logos.map((logo, index) => (
            <motion.div
              key={logo.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="w-32 h-12 rounded-lg bg-secondary/50 border border-border/50 flex items-center justify-center text-muted-foreground font-heading font-medium hover:border-primary/30 hover:text-foreground transition-all duration-300"
            >
              {logo.placeholder}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
