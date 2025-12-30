import { motion } from "framer-motion";
import { Building2, GraduationCap, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const trainingPillars = [
  {
    id: "corporate",
    icon: Building2,
    title: "Corporate AI Training",
    description: "Customized, role-based AI and cloud training programs aligned with enterprise systems, security requirements, and business outcomes.",
    focusAreas: ["Engineering teams", "Platform teams", "Product & data teams"],
    cta: "Explore Corporate Programs",
    link: "/training/corporate",
    color: "primary",
  },
  {
    id: "institutional",
    icon: GraduationCap,
    title: "Institutional Programs",
    description: "Industry-aligned AI and cloud programs designed for universities, institutions, and large-scale academic ecosystems.",
    focusAreas: ["Curriculum enablement", "Faculty upskilling", "Industry-ready programs"],
    cta: "View Institutional Offerings",
    link: "/training/institutional",
    color: "accent",
  },
  {
    id: "executive",
    icon: Users,
    title: "Leadership & Executive AI",
    description: "Executive-level programs enabling leaders to understand, govern, and scale AI responsibly across the enterprise.",
    focusAreas: ["CXOs", "Directors", "Senior leadership"],
    cta: "Executive AI Programs",
    link: "/training/executive",
    color: "neon-cyan",
  },
];

export const Training = () => {
  return (
    <section id="training" className="bg-background relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dots opacity-20" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[150px]" />

      <div className="section-container relative z-10 py-16 md:py-24">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Enterprise & Institutional{" "}
            <span className="text-gradient">AI Training</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
            Executive-ready programs designed to drive real-world AI, Cloud, and Data adoption.
          </p>
        </motion.div>

        {/* Training Pillars as Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {trainingPillars.map((pillar, index) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link to={pillar.link} className="block h-full">
                <div className="glass-card rounded-2xl p-8 h-full hover:border-primary/40 transition-all duration-300 group cursor-pointer">
                  <div className={`w-14 h-14 rounded-xl bg-${pillar.color}/10 flex items-center justify-center mb-6 group-hover:bg-${pillar.color}/15 transition-colors`}>
                    <pillar.icon className={`w-7 h-7 text-${pillar.color}`} strokeWidth={1.5} />
                  </div>
                  
                  <h3 className="font-heading text-xl md:text-2xl font-bold text-foreground mb-4">
                    {pillar.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed mb-6 text-sm">
                    {pillar.description}
                  </p>

                  <div className="mb-6">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3 font-medium">
                      Focus Areas
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {pillar.focusAreas.map((area) => (
                        <span
                          key={area}
                          className="text-xs px-3 py-1.5 rounded-full bg-secondary/50 text-foreground/80 border border-border/50"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
                    {pillar.cta}
                    <ArrowRight size={16} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
