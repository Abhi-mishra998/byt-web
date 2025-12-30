import { motion } from "framer-motion";
import { Bot, Database, Wallet, MessageSquare, Check, Sparkles, ArrowRight } from "lucide-react";

// Import product images
import aiAgentsImg from "@/assets/products/ai-agents.png";
import dataIntelligenceImg from "@/assets/products/data-intelligence.png";
import paymentWeb3Img from "@/assets/products/payment-web3.png";
import aiCommunicationImg from "@/assets/products/ai-communication.png";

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
    image: aiAgentsImg,
    gradient: "from-primary to-neon-cyan",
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
    image: dataIntelligenceImg,
    gradient: "from-neon-cyan to-neon-purple",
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
    image: paymentWeb3Img,
    gradient: "from-amber-500 to-primary",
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
    image: aiCommunicationImg,
    gradient: "from-neon-purple to-primary",
  },
];

export const Products = () => {
  return (
    <section id="products" className="py-24 md:py-32 bg-card relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid opacity-10" />
      <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[200px]" 
      />
      <motion.div 
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 12, repeat: Infinity }}
        className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-neon-purple/10 rounded-full blur-[150px]" 
      />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6"
          >
            <Sparkles className="w-4 h-4" />
            Our Products
          </motion.div>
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
              <motion.div 
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="h-full glass-card rounded-2xl overflow-hidden flex flex-col transition-all duration-300 relative"
              >
                {/* Image Header */}
                <div className="relative h-48 overflow-hidden">
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/70 to-transparent" />
                  
                  {/* Status Badge */}
                  <div className="absolute top-4 right-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-sm ${
                        product.status === "Live"
                          ? "bg-neon-green/20 text-neon-green border border-neon-green/30"
                          : "bg-accent/20 text-accent border border-accent/30"
                      }`}
                    >
                      {product.status === "Live" && (
                        <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
                      )}
                      {product.status}
                    </span>
                  </div>

                  {/* Icon Badge */}
                  <motion.div 
                    className={`absolute bottom-4 left-6 w-12 h-12 rounded-xl bg-gradient-to-br ${product.gradient} p-[1px]`}
                    whileHover={{ rotate: 5, scale: 1.1 }}
                    transition={{ type: "spring" }}
                  >
                    <div className="w-full h-full rounded-xl bg-card/90 backdrop-blur-sm flex items-center justify-center">
                      <product.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
                    </div>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  {/* Title */}
                  <h3 className="font-heading text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                    {product.description}
                  </p>

                  {/* Capabilities */}
                  <div className="mb-5">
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
                  <div className="mt-auto pt-5 border-t border-border/50 group-hover:border-primary/30 transition-colors">
                    <p className="text-sm text-muted-foreground italic mb-4">
                      "{product.valueLine}"
                    </p>
                    <motion.button 
                      className="inline-flex items-center gap-2 text-sm text-primary font-medium opacity-0 group-hover:opacity-100 transition-all duration-300"
                      whileHover={{ x: 5 }}
                    >
                      View Platform
                      <ArrowRight size={14} />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
