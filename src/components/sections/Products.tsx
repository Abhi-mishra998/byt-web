import { motion } from "framer-motion";
import { Bot, Database, Wallet, MessageSquare, Check } from "lucide-react";

const products = [
  {
    icon: Bot,
    name: "Enterprise AI Agents",
    status: "Live",
    description: "Autonomous, secure AI agents designed to operate across enterprise workflows, systems, and data environments.",
    capabilities: [
      "LLM-powered decision engines",
      "Secure system integrations",
      "Role-based controls & auditability",
      "Production-grade orchestration",
    ],
    valueLine: "Enable intelligent automation without compromising governance or reliability.",
  },
  {
    icon: Database,
    name: "Data Intelligence Platforms",
    status: "Live",
    description: "Unified data platforms that transform raw enterprise data into real-time intelligence and AI-ready assets.",
    capabilities: [
      "Scalable data pipelines",
      "Real-time & batch analytics",
      "AI/ML-ready data layers",
      "High availability & fault tolerance",
    ],
    valueLine: "Turn complex data ecosystems into a trusted foundation for AI-driven decisions.",
  },
  {
    icon: Wallet,
    name: "Unified Payment / Web3 Systems",
    status: "Coming Soon",
    description: "Secure, enterprise-grade payment and Web3 platforms enabling compliant, cross-system transactions.",
    capabilities: [
      "Unified payment interfaces",
      "Secure identity & compliance layers",
      "Cross-platform transaction support",
      "Enterprise security controls",
    ],
    valueLine: "Modernize digital transactions with security, compliance, and scalability at the core.",
  },
  {
    icon: MessageSquare,
    name: "AI Communication Platforms",
    status: "Live",
    description: "AI-powered communication platforms enabling intelligent, multilingual, real-time interactions at enterprise scale.",
    capabilities: [
      "Multilingual AI processing",
      "Real-time communication pipelines",
      "Intelligent routing & automation",
      "Enterprise-grade performance",
    ],
    valueLine: "Deliver intelligent, global communication experiences powered by AI.",
  },
];

export const Products = () => {
  return (
    <section id="products" className="py-24 md:py-32 bg-card relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[200px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[150px]" />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Enterprise AI Products &{" "}
            <span className="text-gradient">Platforms</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
            Production-ready platforms designed for scale, security, and continuous innovation.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {products.map((product, index) => (
            <motion.article
              key={product.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="h-full glass-card rounded-2xl p-8 flex flex-col hover:border-primary/40 transition-all duration-300">
                {/* Header Row */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-colors duration-300">
                      <product.icon className="w-7 h-7 text-primary" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="font-heading text-xl font-semibold text-foreground">
                        {product.name}
                      </h3>
                    </div>
                  </div>
                  
                  {/* Status Badge */}
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${
                      product.status === "Live"
                        ? "bg-neon-green/10 text-neon-green border border-neon-green/20"
                        : "bg-accent/10 text-accent border border-accent/20"
                    }`}
                  >
                    {product.status === "Live" && (
                      <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
                    )}
                    {product.status}
                  </span>
                </div>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {product.description}
                </p>

                {/* Capabilities */}
                <div className="mb-6">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3 font-medium">
                    Key Capabilities
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {product.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-center gap-2 text-sm text-foreground/80"
                      >
                        <Check size={14} className="text-primary flex-shrink-0" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Value Line & CTA */}
                <div className="mt-auto pt-6 border-t border-border/50">
                  <p className="text-sm text-muted-foreground italic mb-4">
                    "{product.valueLine}"
                  </p>
                  <button className="inline-flex items-center gap-2 text-sm text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    View Platform
                    <span className="w-4 h-4 rounded-full border border-primary/50 flex items-center justify-center">
                      <span className="w-1 h-1 rounded-full bg-primary" />
                    </span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
