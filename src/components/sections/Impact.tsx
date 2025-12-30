import { motion } from "framer-motion";
import { Search, Lightbulb, Rocket, Zap } from "lucide-react";

const steps = [
  {
    icon: Search,
    step: "01",
    title: "Discover",
    description: "Deep-dive assessment of your infrastructure and AI readiness.",
    color: "from-primary to-neon-cyan",
  },
  {
    icon: Lightbulb,
    step: "02",
    title: "Design",
    description: "Custom architecture blueprints aligned with your goals.",
    color: "from-neon-cyan to-neon-purple",
  },
  {
    icon: Rocket,
    step: "03",
    title: "Deploy",
    description: "Rapid implementation with measurable business outcomes.",
    color: "from-neon-purple to-primary",
  },
];

export const Impact = () => {
  return (
    <section className="py-24 bg-card relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-grid opacity-10" />
      <motion.div
        animate={{ 
          rotate: 360,
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-conic from-primary/10 via-transparent to-neon-purple/10 blur-3xl"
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
            <Zap className="w-4 h-4" />
            Our Process
          </motion.div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            How ByteHubble Creates{" "}
            <span className="relative">
              <span className="text-gradient">Impact</span>
              <motion.span
                className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary to-neon-purple rounded-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              />
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A proven methodology for enterprise transformation
          </p>
        </motion.div>

        <div className="relative">
          {/* Animated Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 -translate-y-1/2">
            <motion.div
              className="h-1 bg-gradient-to-r from-primary via-neon-cyan to-neon-purple rounded-full"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.5 }}
            />
            {/* Traveling Light */}
            <motion.div
              className="absolute top-0 w-20 h-1 bg-gradient-to-r from-transparent via-white to-transparent blur-sm"
              animate={{ x: ["-10%", "110%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatDelay: 1 }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 50, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative"
              >
                <motion.div 
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="glass-card rounded-2xl p-8 text-center hover:border-primary/50 transition-all duration-500 group relative overflow-hidden"
                >
                  {/* Hover Glow Effect */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  />
                  
                  {/* Animated Border */}
                  <div className="absolute inset-0 rounded-2xl overflow-hidden">
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-r ${step.color} opacity-0 group-hover:opacity-100`}
                      style={{ padding: "1px" }}
                      initial={false}
                    >
                      <div className="absolute inset-[1px] bg-card rounded-2xl" />
                    </motion.div>
                  </div>

                  <div className="relative z-10">
                    {/* Icon Container */}
                    <div className="relative mb-6 mx-auto w-24 h-24">
                      <motion.div 
                        className={`absolute inset-0 rounded-full bg-gradient-to-br ${step.color} opacity-20`}
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                      />
                      <div className="absolute inset-2 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center border border-border/50">
                        <motion.div
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                        >
                          <step.icon className="w-10 h-10 text-primary" strokeWidth={1.5} />
                        </motion.div>
                      </div>
                      
                      {/* Step Number Badge */}
                      <motion.div 
                        className={`absolute -top-2 -right-2 w-10 h-10 rounded-full bg-gradient-to-br ${step.color} text-primary-foreground font-heading font-bold text-sm flex items-center justify-center shadow-lg`}
                        initial={{ scale: 0, rotate: -180 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", delay: 0.5 + index * 0.2 }}
                      >
                        {step.step}
                      </motion.div>
                    </div>

                    <motion.h3 
                      className="font-heading text-2xl font-semibold text-foreground mb-3"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                    >
                      {step.title}
                    </motion.h3>
                    <p className="text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
