import { motion } from "framer-motion";
import { 
  Compass, 
  Bot, 
  Database, 
  Server, 
  TrendingDown, 
  ShieldCheck,
  ArrowRight,
  Sparkles
} from "lucide-react";

// Import solution images
import aiStrategyImg from "@/assets/solutions/ai-strategy.png";
import aiAgentsImg from "@/assets/solutions/ai-agents.png";
import dataPlatformImg from "@/assets/solutions/data-platform.png";
import cloudInfraImg from "@/assets/solutions/cloud-infrastructure.png";
import costOptImg from "@/assets/solutions/cost-optimization.png";
import securityImg from "@/assets/solutions/security-compliance.png";

const solutions = [
  {
    icon: Compass,
    title: "AI Strategy & Architecture",
    description: "Define a clear, scalable AI roadmap aligned with business goals, governance, and enterprise constraints.",
    focus: ["AI adoption strategy", "Architecture design", "Governance & scale readiness"],
    outcome: "Move from experimentation to production-grade AI with confidence.",
    gradient: "from-primary to-neon-cyan",
    image: aiStrategyImg,
  },
  {
    icon: Bot,
    title: "AI Agents & Product Engineering",
    description: "Design and build intelligent AI agents and GenAI-powered products that operate autonomously at enterprise scale.",
    focus: ["AI agents", "LLM systems", "Enterprise product engineering"],
    outcome: "Deploy secure, reliable AI systems that deliver real business value.",
    gradient: "from-neon-cyan to-neon-purple",
    image: aiAgentsImg,
  },
  {
    icon: Database,
    title: "Data Platforms & Engineering",
    description: "Architect modern data platforms that power analytics, AI, and real-time decision-making across the organization.",
    focus: ["Data pipelines", "Analytics platforms", "High-performance data systems"],
    outcome: "Turn complex data into trusted, actionable intelligence.",
    gradient: "from-neon-purple to-primary",
    image: dataPlatformImg,
  },
  {
    icon: Server,
    title: "Cloud Infrastructure & SRE",
    description: "Build resilient, scalable cloud infrastructure with reliability engineered from day one.",
    focus: ["Multi-cloud architectures", "SRE practices", "High availability & disaster recovery"],
    outcome: "Achieve enterprise-grade uptime, performance, and operational excellence.",
    gradient: "from-primary to-neon-cyan",
    image: cloudInfraImg,
  },
  {
    icon: TrendingDown,
    title: "Cloud & Cost Optimization",
    description: "Optimize cloud spend without compromising performance, security, or scalability.",
    focus: ["Cost governance", "Performance tuning", "FinOps best practices"],
    outcome: "Reduce cloud costs while improving system efficiency and reliability.",
    gradient: "from-neon-cyan to-neon-purple",
    image: costOptImg,
  },
  {
    icon: ShieldCheck,
    title: "Security, Governance & Compliance",
    description: "Embed security, governance, and compliance across AI, data, and cloud platforms.",
    focus: ["Security architecture", "Compliance frameworks", "Risk management"],
    outcome: "Operate with confidence in regulated, high-risk environments.",
    gradient: "from-neon-purple to-primary",
    image: securityImg,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, rotateX: -10 },
  visible: { 
    opacity: 1, 
    y: 0, 
    rotateX: 0,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

export const Solutions = () => {
  return (
    <section id="solutions" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-dots opacity-30" />
      <motion.div
        animate={{ 
          backgroundPosition: ["0% 0%", "100% 100%"],
        }}
        transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
        className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-neon-purple/5"
      />
      
      {/* Floating Orbs */}
      <motion.div
        animate={{ 
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-0 w-72 h-72 bg-primary/10 rounded-full blur-[100px]"
      />
      <motion.div
        animate={{ 
          x: [0, -50, 0],
          y: [0, 30, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 left-0 w-72 h-72 bg-neon-purple/10 rounded-full blur-[100px]"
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
            What We Offer
          </motion.div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Enterprise AI, Data &{" "}
            <span className="relative">
              <span className="text-gradient">Cloud Solutions</span>
              <motion.span
                className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary to-neon-purple rounded-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              />
            </span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
            Production-grade systems designed for scale, security, and measurable business impact.
          </p>
        </motion.div>

        {/* Solutions Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {solutions.map((solution) => (
            <motion.article
              key={solution.title}
              variants={cardVariants}
              className="group"
            >
              <motion.div 
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="h-full glass-card rounded-2xl overflow-hidden flex flex-col transition-all duration-300 relative"
              >
                {/* Image */}
                <div className="relative h-44 overflow-hidden">
                  <motion.img
                    src={solution.image}
                    alt={solution.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                  
                  {/* Icon Badge */}
                  <motion.div 
                    className={`absolute bottom-4 left-6 w-12 h-12 rounded-xl bg-gradient-to-br ${solution.gradient} p-[1px]`}
                    whileHover={{ rotate: 5, scale: 1.1 }}
                    transition={{ type: "spring" }}
                  >
                    <div className="w-full h-full rounded-xl bg-card/90 backdrop-blur-sm flex items-center justify-center">
                      <solution.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
                    </div>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow relative z-10">
                  {/* Animated Border Glow */}
                  <div className="absolute inset-0 rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className={`absolute inset-0 bg-gradient-to-r ${solution.gradient} opacity-10`} />
                  </div>

                  <div className="relative z-10">
                    {/* Title */}
                    <h3 className="font-heading text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                      {solution.title}
                    </h3>

                    {/* Description */}
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                      {solution.description}
                    </p>

                    {/* Focus Areas */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {solution.focus.map((item, i) => (
                        <motion.span
                          key={item}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.1 * i }}
                          className="text-xs px-3 py-1.5 rounded-full bg-secondary/80 text-muted-foreground border border-border/50 group-hover:border-primary/30 transition-colors duration-300"
                        >
                          {item}
                        </motion.span>
                      ))}
                    </div>

                    {/* Outcome */}
                    <div className="mt-auto pt-4 border-t border-border/50 group-hover:border-primary/30 transition-colors duration-300">
                      <p className="text-sm text-foreground/80 italic leading-relaxed">
                        "{solution.outcome}"
                      </p>
                    </div>

                    {/* Learn More CTA */}
                    <motion.button 
                      className="mt-4 inline-flex items-center gap-2 text-sm text-primary font-medium opacity-0 group-hover:opacity-100 transition-all duration-300"
                      whileHover={{ x: 5 }}
                    >
                      Learn More
                      <ArrowRight size={14} />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
