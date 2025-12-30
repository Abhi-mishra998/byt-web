import { motion } from "framer-motion";
import { Sparkles, BarChart3, Shield, Cpu } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const products = [
  {
    icon: Sparkles,
    name: "ByteAgent Studio",
    description: "No-code platform for building and deploying enterprise AI agents.",
    status: "Live",
  },
  {
    icon: BarChart3,
    name: "DataFlow Engine",
    description: "Real-time data pipeline orchestration and monitoring platform.",
    status: "Live",
  },
  {
    icon: Shield,
    name: "CloudGuard AI",
    description: "Intelligent cloud security posture management with threat prediction.",
    status: "Coming Soon",
  },
  {
    icon: Cpu,
    name: "MLOps Accelerator",
    description: "End-to-end machine learning lifecycle management platform.",
    status: "Coming Soon",
  },
];

export const Products = () => {
  return (
    <section id="products" className="py-24 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-dots opacity-30" />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Products & <span className="text-gradient">Platforms</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Purpose-built solutions for the modern enterprise
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group glass-card rounded-2xl p-8 hover:border-primary/50 transition-all duration-500"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-500">
                  <product.icon className="w-7 h-7 text-primary" />
                </div>
                <Badge
                  variant={product.status === "Live" ? "default" : "secondary"}
                  className={
                    product.status === "Live"
                      ? "bg-neon-green/20 text-neon-green border-neon-green/30"
                      : "bg-accent/20 text-accent border-accent/30"
                  }
                >
                  {product.status}
                </Badge>
              </div>
              <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                {product.name}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
