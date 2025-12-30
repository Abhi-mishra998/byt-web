import { motion } from "framer-motion";
import { Landmark, HeartPulse, Truck, Building2, Sparkles } from "lucide-react";

// Import industry images
import bankingImg from "@/assets/industries/banking-finance.png";
import healthcareImg from "@/assets/industries/healthcare.png";
import supplyChainImg from "@/assets/industries/supply-chain.png";
import governmentImg from "@/assets/industries/government.png";

const industries = [
  {
    icon: Landmark,
    title: "Banking & Finance",
    description: "AI-powered risk models, fraud detection, and regulatory compliance automation.",
    image: bankingImg,
    gradient: "from-amber-500 to-primary",
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    description: "Clinical decision support, patient flow optimization, and medical imaging AI.",
    image: healthcareImg,
    gradient: "from-primary to-neon-cyan",
  },
  {
    icon: Truck,
    title: "Supply Chain",
    description: "Demand forecasting, logistics optimization, and real-time visibility platforms.",
    image: supplyChainImg,
    gradient: "from-neon-cyan to-neon-purple",
  },
  {
    icon: Building2,
    title: "Government",
    description: "Secure cloud modernization, citizen services automation, and data governance.",
    image: governmentImg,
    gradient: "from-neon-purple to-primary",
  },
];

export const Industries = () => {
  return (
    <section id="industries" className="py-24 bg-background relative overflow-hidden">
      {/* Background Glow */}
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/10 rounded-full blur-[150px]" 
      />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6"
          >
            <Sparkles className="w-4 h-4" />
            Industries We Serve
          </motion.div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Industry <span className="text-gradient">Solutions</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Domain expertise across critical sectors
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="glass-card rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-500 h-full"
              >
                {/* Image */}
                <div className="relative h-40 overflow-hidden">
                  <motion.img
                    src={industry.image}
                    alt={industry.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent" />
                  
                  {/* Icon Badge */}
                  <motion.div 
                    className={`absolute bottom-3 left-4 w-10 h-10 rounded-lg bg-gradient-to-br ${industry.gradient} p-[1px]`}
                    whileHover={{ rotate: 5, scale: 1.1 }}
                    transition={{ type: "spring" }}
                  >
                    <div className="w-full h-full rounded-lg bg-card/90 backdrop-blur-sm flex items-center justify-center">
                      <industry.icon className="w-5 h-5 text-primary" />
                    </div>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-heading text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                    {industry.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {industry.description}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
