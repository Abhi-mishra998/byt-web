import { motion } from "framer-motion";
import { Brain, Bot, Database, Cloud } from "lucide-react";

const capabilities = [
  {
    icon: Brain,
    title: "AI Strategy & Architecture",
    description: "Enterprise AI roadmaps aligned with business objectives. From assessment to implementation.",
  },
  {
    icon: Bot,
    title: "AI Agents & Product Engineering",
    description: "Autonomous AI agents and intelligent products that transform operations at scale.",
  },
  {
    icon: Database,
    title: "Data Platforms & Infrastructure",
    description: "Modern data architectures built for real-time analytics and machine learning workloads.",
  },
  {
    icon: Cloud,
    title: "Cloud & Cost Optimization",
    description: "Multi-cloud strategies that maximize performance while minimizing operational costs.",
  },
];

export const Capabilities = () => {
  return (
    <section id="capabilities" className="py-24 bg-background">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Core Platform <span className="text-gradient">Capabilities</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            End-to-end solutions designed for enterprise complexity and scale
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {capabilities.map((cap, index) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group glass-card rounded-2xl p-8 hover:border-primary/50 transition-all duration-500 hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:shadow-lg group-hover:shadow-primary/20 transition-all duration-500">
                <cap.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-foreground mb-4">
                {cap.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {cap.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
