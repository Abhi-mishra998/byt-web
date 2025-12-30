import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { ContactModal } from "@/components/ContactModal";

const backgrounds = [
  {
    gradient: "from-background via-background to-primary/20",
    orb1: "bg-primary/40",
    orb2: "bg-neon-purple/30",
    orb3: "bg-neon-cyan/20",
    accent: "primary",
  },
  {
    gradient: "from-background via-background to-neon-purple/20",
    orb1: "bg-neon-purple/40",
    orb2: "bg-primary/30",
    orb3: "bg-accent/20",
    accent: "neon-purple",
  },
  {
    gradient: "from-background via-background to-neon-cyan/20",
    orb1: "bg-neon-cyan/40",
    orb2: "bg-accent/30",
    orb3: "bg-primary/20",
    accent: "neon-cyan",
  },
  {
    gradient: "from-background via-background to-accent/20",
    orb1: "bg-accent/40",
    orb2: "bg-neon-cyan/30",
    orb3: "bg-neon-purple/20",
    accent: "accent",
  },
];

export const Hero = () => {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [currentBg, setCurrentBg] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % backgrounds.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const bg = backgrounds[currentBg];

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Changing Backgrounds */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentBg}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className={`absolute inset-0 bg-gradient-to-br ${bg.gradient}`}
          />
        </AnimatePresence>

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-grid opacity-20" />

        {/* Hexagon Pattern Overlay */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hexagons" width="50" height="43.4" patternUnits="userSpaceOnUse" patternTransform="scale(2)">
                <polygon 
                  points="25,0 50,14.4 50,43.4 25,57.8 0,43.4 0,14.4" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="0.5"
                  className="text-primary/20"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hexagons)" />
          </svg>
        </div>
        
        {/* Animated Orbs with Changing Colors */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`orb1-${currentBg}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: 1,
              scale: [1, 1.3, 1],
            }}
            exit={{ opacity: 0 }}
            transition={{ 
              opacity: { duration: 1 },
              scale: { duration: 8, repeat: Infinity, ease: "easeInOut" }
            }}
            className={`absolute top-1/4 left-1/4 w-[500px] h-[500px] ${bg.orb1} rounded-full blur-[150px]`}
          />
        </AnimatePresence>
        
        <AnimatePresence mode="wait">
          <motion.div
            key={`orb2-${currentBg}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: 1,
              scale: [1.2, 1, 1.2],
            }}
            exit={{ opacity: 0 }}
            transition={{ 
              opacity: { duration: 1 },
              scale: { duration: 10, repeat: Infinity, ease: "easeInOut" }
            }}
            className={`absolute bottom-1/4 right-1/4 w-[400px] h-[400px] ${bg.orb2} rounded-full blur-[120px]`}
          />
        </AnimatePresence>
        
        <motion.div 
          animate={{ 
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute top-1/2 left-1/2 w-64 h-64 ${bg.orb3} rounded-full blur-[100px]`}
        />

        {/* Rotating Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-primary/10 pointer-events-none"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-dashed border-neon-cyan/10 pointer-events-none"
        />

        {/* Floating Particles */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary/60 rounded-full"
            style={{
              left: `${10 + i * 8}%`,
              top: `${15 + (i % 4) * 20}%`,
            }}
            animate={{
              y: [-30, 30, -30],
              x: [-10, 10, -10],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.2,
            }}
          />
        ))}

        {/* Scanning Lines */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute h-px w-full bg-gradient-to-r from-transparent via-primary/50 to-transparent"
            animate={{ y: ["-100vh", "100vh"] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute w-px h-full bg-gradient-to-b from-transparent via-neon-cyan/30 to-transparent"
            animate={{ x: ["-100vw", "100vw"] }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          />
        </div>

        {/* Cyber Lines */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute h-px w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent"
            style={{ top: "25%" }}
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute h-px w-full bg-gradient-to-r from-transparent via-neon-cyan/30 to-transparent"
            style={{ top: "50%" }}
            animate={{ x: ["100%", "-100%"] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute h-px w-full bg-gradient-to-r from-transparent via-neon-purple/30 to-transparent"
            style={{ top: "75%" }}
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          />
        </div>

        {/* Corner Accents */}
        <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-primary/20 pointer-events-none" />
        <div className="absolute top-0 right-0 w-32 h-32 border-r-2 border-t-2 border-primary/20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 border-l-2 border-b-2 border-primary/20 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-primary/20 pointer-events-none" />

        {/* Background Indicator Dots */}
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {backgrounds.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentBg(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentBg 
                  ? "bg-primary w-6" 
                  : "bg-primary/30 hover:bg-primary/50"
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative z-10 section-container pt-32 pb-20">
          <div className="max-w-4xl mx-auto text-center">

            {/* Enterprise Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-center gap-4 mb-8"
            >
              <motion.div 
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 backdrop-blur-sm"
                whileHover={{ scale: 1.02 }}
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 rounded-full bg-green-500"
                />
                <span className="text-sm text-foreground/90 font-medium">Trusted by 50+ Enterprises</span>
              </motion.div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-8"
            >
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                Build the Future with{" "}
              </motion.span>
              <motion.span 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="relative inline-block"
              >
                <span className="bg-gradient-to-r from-primary via-neon-cyan to-neon-purple bg-clip-text text-transparent bg-[length:200%_auto] animate-shimmer">
                  Intelligent Infrastructure
                </span>
                <motion.span
                  className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary via-neon-cyan to-neon-purple rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                />
              </motion.span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8"
            >
              Transform your enterprise with AI-native architectures, intelligent agents, 
              and cloud platforms engineered for scale and security.
            </motion.p>

            {/* Quick Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap items-center justify-center gap-6 mb-10"
            >
              {[
                { value: "$40M+", label: "Cloud Costs Saved" },
                { value: "99.9%", label: "Uptime SLA" },
                { value: "18+", label: "Years Experience" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card/30 backdrop-blur-sm border border-border/30"
                >
                  <span className="font-heading font-bold text-primary">{stat.value}</span>
                  <span className="text-sm text-muted-foreground">{stat.label}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  variant="hero" 
                  size="xl" 
                  className="group"
                  onClick={() => setIsContactOpen(true)}
                >
                  Schedule a Consultation
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  variant="hero-outline" 
                  size="xl" 
                  className="group backdrop-blur-sm"
                  onClick={() => {
                    const element = document.getElementById("solutions");
                    if (element) {
                      element.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                >
                  <Play size={18} className="group-hover:scale-110 transition-transform" />
                  Explore Solutions
                </Button>
              </motion.div>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div 
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-10 rounded-full border-2 border-primary/40 flex items-start justify-center p-2 backdrop-blur-sm"
            >
              <motion.div
                animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1.5 h-1.5 rounded-full bg-primary"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Modal */}
      <ContactModal open={isContactOpen} onOpenChange={setIsContactOpen} />
    </>
  );
};
