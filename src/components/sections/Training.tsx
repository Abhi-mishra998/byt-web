import { motion } from "framer-motion";
import { Building2, GraduationCap, Users, ArrowRight, TrendingUp, Award, Clock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

import corporateImg from "@/assets/training/corporate-training.png";
import institutionalImg from "@/assets/training/institutional-programs.png";
import executiveImg from "@/assets/training/executive-ai.png";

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
    image: corporateImg,
    stats: { value: "5,000+", label: "Engineers Trained" },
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
    image: institutionalImg,
    stats: { value: "50+", label: "Partner Institutions" },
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
    image: executiveImg,
    stats: { value: "200+", label: "Executives Certified" },
  },
];

const globalStats = [
  { icon: TrendingUp, value: "98%", label: "Completion Rate" },
  { icon: Award, value: "4.9/5", label: "Average Rating" },
  { icon: Clock, value: "40+", label: "Training Hours" },
  { icon: CheckCircle, value: "100%", label: "Practical Labs" },
];

export const Training = () => {
  return (
    <section id="training" className="bg-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-dots opacity-20" />
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[150px]" 
      />
      <motion.div 
        animate={{ scale: [1, 1.3, 1], opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 10, repeat: Infinity, delay: 2 }}
        className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px]" 
      />

      <div className="section-container relative z-10 py-20 md:py-32">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6"
          >
            <Award className="w-4 h-4" />
            Industry-Leading Programs
          </motion.div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Enterprise & Institutional{" "}
            <span className="relative inline-block">
              <span className="text-gradient">AI Training</span>
              <motion.span
                className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent rounded-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              />
            </span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
            Executive-ready programs designed to drive real-world AI, Cloud, and Data adoption.
          </p>
        </motion.div>

        {/* Global Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-card rounded-2xl p-6 mb-12 border border-border/50"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {globalStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-heading text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Training Pillars with Images */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {trainingPillars.map((pillar, index) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <Link to={pillar.link} className="block h-full">
                <motion.div 
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="glass-card rounded-2xl overflow-hidden h-full hover:border-primary/40 transition-all duration-500 group cursor-pointer"
                >
                  {/* Image Section */}
                  <div className="relative h-48 overflow-hidden">
                    <motion.img
                      src={pillar.image}
                      alt={pillar.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                    
                    {/* Stat Badge */}
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="absolute top-4 right-4 glass-card rounded-xl px-4 py-2 border border-border/50"
                    >
                      <p className="font-heading text-lg font-bold text-primary">{pillar.stats.value}</p>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{pillar.stats.label}</p>
                    </motion.div>

                    {/* Icon Badge */}
                    <div className={`absolute bottom-4 left-6 w-14 h-14 rounded-xl bg-${pillar.color}/20 backdrop-blur-sm flex items-center justify-center border border-${pillar.color}/30 group-hover:scale-110 transition-transform`}>
                      <pillar.icon className={`w-7 h-7 text-${pillar.color}`} strokeWidth={1.5} />
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-6 pt-4">
                    <h3 className="font-heading text-xl md:text-2xl font-bold text-foreground mb-3">
                      {pillar.title}
                    </h3>
                    
                    <p className="text-muted-foreground leading-relaxed mb-5 text-sm">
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
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground mb-6">
            Looking for customized training solutions for your organization?
          </p>
          <Button variant="hero" size="lg" asChild>
            <Link to="/training" className="gap-2">
              View All Programs
              <ArrowRight size={18} />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
