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
    <section className="py-32 bg-card relative overflow-hidden">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 bg-grid opacity-10" />
      
      {/* Rotating Conic Gradient */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-conic from-primary/10 via-transparent to-neon-purple/10 blur-3xl"
      />
      
      {/* Floating Orbs */}
      <motion.div
        animate={{ y: [-30, 30, -30], x: [-20, 20, -20] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-20 w-40 h-40 bg-primary/10 rounded-full blur-[80px]"
      />
      <motion.div
        animate={{ y: [20, -20, 20], x: [20, -20, 20] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-20 w-60 h-60 bg-neon-purple/10 rounded-full blur-[100px]"
      />

      {/* Cyber Grid Lines */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`h-${i}`}
            className="absolute h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent w-full"
            style={{ top: `${20 + i * 15}%` }}
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 8, repeat: Infinity, delay: i * 0.5, ease: "linear" }}
          />
        ))}
      </div>

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", duration: 0.8 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-8 backdrop-blur-sm"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <Zap className="w-4 h-4" />
            </motion.div>
            Our Process
          </motion.div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            How ByteHubble Creates{" "}
            <span className="relative inline-block">
              <span className="text-gradient">Impact</span>
              <motion.span
                className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary to-neon-purple rounded-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              />
              {/* Glow effect under text */}
              <motion.span
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-32 h-8 bg-primary/30 blur-xl rounded-full"
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A proven methodology for enterprise transformation
          </p>
        </motion.div>

        <div className="relative">
          {/* Enhanced Animated Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-[15%] right-[15%] -translate-y-1/2 z-0">
            {/* Base line with glow */}
            <motion.div
              className="h-1 bg-gradient-to-r from-primary via-neon-cyan to-neon-purple rounded-full relative"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.5 }}
            >
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary via-neon-cyan to-neon-purple blur-md opacity-60" />
            </motion.div>
            
            {/* Multiple traveling lights */}
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="absolute top-0 w-24 h-1 bg-gradient-to-r from-transparent via-white to-transparent"
                style={{ filter: "blur(2px)" }}
                animate={{ x: ["-20%", "120%"] }}
                transition={{ 
                  duration: 2.5, 
                  repeat: Infinity, 
                  ease: "easeInOut", 
                  delay: i * 0.8,
                }}
              />
            ))}
            
            {/* Connection nodes */}
            {[0, 50, 100].map((pos, i) => (
              <motion.div
                key={i}
                className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-primary"
                style={{ left: `${pos}%`, transform: "translate(-50%, -50%)" }}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 + i * 0.2, type: "spring" }}
              >
                <motion.div
                  className="absolute inset-0 rounded-full bg-primary"
                  animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                />
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 60, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.2, type: "spring" }}
                className="relative z-10"
              >
                <motion.div 
                  whileHover={{ y: -12, scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="glass-card rounded-3xl p-10 text-center hover:border-primary/50 transition-all duration-500 group relative overflow-hidden"
                >
                  {/* Animated background gradient on hover */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  />
                  
                  {/* Scanning line effect on hover */}
                  <motion.div
                    className="absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <motion.div
                      className="absolute h-px w-full bg-gradient-to-r from-transparent via-primary/50 to-transparent"
                      animate={{ y: ["-100%", "2000%"] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    />
                  </motion.div>

                  {/* Animated corner accents */}
                  <div className="absolute top-0 left-0 w-16 h-16 overflow-hidden">
                    <motion.div
                      className={`absolute top-0 left-0 w-px h-8 bg-gradient-to-b ${step.color}`}
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + index * 0.2 }}
                    />
                    <motion.div
                      className={`absolute top-0 left-0 w-8 h-px bg-gradient-to-r ${step.color}`}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + index * 0.2 }}
                    />
                  </div>
                  <div className="absolute bottom-0 right-0 w-16 h-16 overflow-hidden">
                    <motion.div
                      className={`absolute bottom-0 right-0 w-px h-8 bg-gradient-to-t ${step.color}`}
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.6 + index * 0.2 }}
                    />
                    <motion.div
                      className={`absolute bottom-0 right-0 w-8 h-px bg-gradient-to-l ${step.color}`}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.6 + index * 0.2 }}
                    />
                  </div>

                  <div className="relative z-10">
                    {/* Enhanced Icon Container with orbital ring */}
                    <div className="relative mb-8 mx-auto w-28 h-28">
                      {/* Outer orbital ring */}
                      <motion.div
                        className={`absolute inset-0 rounded-full border-2 border-dashed border-primary/30`}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      />
                      
                      {/* Orbiting dot */}
                      <motion.div
                        className="absolute w-2 h-2 rounded-full bg-primary shadow-lg shadow-primary/50"
                        style={{ top: "50%", left: "50%" }}
                        animate={{
                          x: [42, 0, -42, 0, 42],
                          y: [0, 42, 0, -42, 0],
                        }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear", delay: index * 0.5 }}
                      />
                      
                      {/* Pulsing glow background */}
                      <motion.div 
                        className={`absolute inset-2 rounded-full bg-gradient-to-br ${step.color} opacity-20`}
                        animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.35, 0.2] }}
                        transition={{ duration: 2.5, repeat: Infinity, delay: index * 0.4 }}
                      />
                      
                      {/* Inner icon container */}
                      <div className="absolute inset-4 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center border border-border/50 shadow-xl">
                        <motion.div
                          whileHover={{ rotate: 360, scale: 1.1 }}
                          transition={{ duration: 0.6 }}
                        >
                          <step.icon className="w-10 h-10 text-primary" strokeWidth={1.5} />
                        </motion.div>
                      </div>
                      
                      {/* Step Number Badge with glow */}
                      <motion.div 
                        className={`absolute -top-2 -right-2 w-11 h-11 rounded-full bg-gradient-to-br ${step.color} text-primary-foreground font-heading font-bold text-sm flex items-center justify-center shadow-lg`}
                        initial={{ scale: 0, rotate: -180 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", delay: 0.6 + index * 0.2 }}
                      >
                        <motion.div
                          className={`absolute inset-0 rounded-full bg-gradient-to-br ${step.color}`}
                          animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                        <span className="relative z-10">{step.step}</span>
                      </motion.div>
                    </div>

                    <motion.h3 
                      className="font-heading text-2xl font-semibold text-foreground mb-4"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                    >
                      {step.title}
                    </motion.h3>
                    <motion.p 
                      className="text-muted-foreground leading-relaxed"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                    >
                      {step.description}
                    </motion.p>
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
