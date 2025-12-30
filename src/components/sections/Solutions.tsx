import { motion } from "framer-motion";
import { 
  Compass, 
  Bot, 
  Database, 
  Server, 
  TrendingDown, 
  ShieldCheck,
  ArrowRight
} from "lucide-react";

const solutions = [
  {
    icon: Compass,
    title: "AI Strategy & Architecture",
    description: "Define a clear, scalable AI roadmap aligned with business goals, governance, and enterprise constraints.",
    focus: ["AI adoption strategy", "Architecture design", "Governance & scale readiness"],
    outcome: "Move from experimentation to production-grade AI with confidence.",
  },
  {
    icon: Bot,
    title: "AI Agents & Product Engineering",
    description: "Design and build intelligent AI agents and GenAI-powered products that operate autonomously at enterprise scale.",
    focus: ["AI agents", "LLM systems", "Enterprise product engineering"],
    outcome: "Deploy secure, reliable AI systems that deliver real business value.",
  },
  {
    icon: Database,
    title: "Data Platforms & Engineering",
    description: "Architect modern data platforms that power analytics, AI, and real-time decision-making across the organization.",
    focus: ["Data pipelines", "Analytics platforms", "High-performance data systems"],
    outcome: "Turn complex data into trusted, actionable intelligence.",
  },
  {
    icon: Server,
    title: "Cloud Infrastructure & SRE",
    description: "Build resilient, scalable cloud infrastructure with reliability engineered from day one.",
    focus: ["Multi-cloud architectures", "SRE practices", "High availability & disaster recovery"],
    outcome: "Achieve enterprise-grade uptime, performance, and operational excellence.",
  },
  {
    icon: TrendingDown,
    title: "Cloud & Cost Optimization",
    description: "Optimize cloud spend without compromising performance, security, or scalability.",
    focus: ["Cost governance", "Performance tuning", "FinOps best practices"],
    outcome: "Reduce cloud costs while improving system efficiency and reliability.",
  },
  {
    icon: ShieldCheck,
    title: "Security, Governance & Compliance",
    description: "Embed security, governance, and compliance across AI, data, and cloud platforms.",
    focus: ["Security architecture", "Compliance frameworks", "Risk management"],
    outcome: "Operate with confidence in regulated, high-risk environments.",
  },
];

export const Solutions = () => {
  return (
    <section id="solutions" className="py-24 md:py-32 bg-background relative">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-dots opacity-30" />
      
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
            Enterprise AI, Data &{" "}
            <span className="text-gradient">Cloud Solutions</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
            Production-grade systems designed for scale, security, and measurable business impact.
          </p>
        </motion.div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {solutions.map((solution, index) => (
            <motion.article
              key={solution.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="h-full glass-card rounded-2xl p-8 flex flex-col hover:border-primary/40 transition-all duration-300 hover:-translate-y-1">
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/15 transition-colors duration-300">
                  <solution.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
                </div>

                {/* Title */}
                <h3 className="font-heading text-xl font-semibold text-foreground mb-4">
                  {solution.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                  {solution.description}
                </p>

                {/* Focus Areas */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {solution.focus.map((item) => (
                    <span
                      key={item}
                      className="text-xs px-3 py-1.5 rounded-full bg-secondary/80 text-muted-foreground border border-border/50"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Outcome */}
                <div className="mt-auto pt-5 border-t border-border/50">
                  <p className="text-sm text-foreground/80 italic leading-relaxed">
                    "{solution.outcome}"
                  </p>
                </div>

                {/* Learn More CTA */}
                <button className="mt-5 inline-flex items-center gap-2 text-sm text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Learn More
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
