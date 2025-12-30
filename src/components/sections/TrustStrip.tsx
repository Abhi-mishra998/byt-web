import { motion } from "framer-motion";
import { Building2, Globe, Shield, Zap, Server } from "lucide-react";

const logos = [
  { name: "Global Finance Corp", icon: Building2 },
  { name: "TechScale Solutions", icon: Globe },
  { name: "SecureCloud Inc", icon: Shield },
  { name: "DataFlow Systems", icon: Zap },
  { name: "Enterprise Networks", icon: Server },
];

export const TrustStrip = () => {
  return (
    <section className="py-20 bg-card/50 border-y border-border/50 overflow-hidden">
      <div className="section-container">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center text-muted-foreground text-sm uppercase tracking-widest mb-12"
        >
          Trusted by leading enterprises across industries
        </motion.p>

        {/* Logo Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, staggerChildren: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6"
        >
          {logos.map((logo, index) => (
            <motion.div
              key={logo.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="glass-card rounded-xl p-6 flex flex-col items-center justify-center gap-3 hover:border-primary/40 transition-all duration-300 hover:-translate-y-1">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                  <logo.icon className="w-6 h-6 text-primary/70 group-hover:text-primary transition-colors duration-300" />
                </div>
                <span className="text-xs text-muted-foreground font-medium text-center group-hover:text-foreground transition-colors duration-300">
                  {logo.name}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { value: "50+", label: "Enterprise Clients" },
            { value: "$40M+", label: "Cloud Costs Saved" },
            { value: "99.9%", label: "Uptime SLA" },
            { value: "15+", label: "Years Experience" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
              className="text-center"
            >
              <p className="font-heading text-3xl md:text-4xl font-bold text-gradient mb-2">
                {stat.value}
              </p>
              <p className="text-muted-foreground text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
