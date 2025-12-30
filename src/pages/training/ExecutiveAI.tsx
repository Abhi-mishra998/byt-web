import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Users, CheckCircle2, Award, TrendingUp, Clock, Target, Briefcase, Shield, BarChart3, Lightbulb, Scale, DollarSign, Quote } from "lucide-react";
import { Link } from "react-router-dom";

import heroImage from "@/assets/training/executive-hero.png";
import testimonial1 from "@/assets/training/executive-testimonial-1.png";
import testimonial2 from "@/assets/training/executive-testimonial-2.png";

const programStats = [
  { icon: Award, value: "200+", label: "Executives Certified" },
  { icon: TrendingUp, value: "95%", label: "Satisfaction Rate" },
  { icon: Clock, value: "24hrs", label: "Program Duration" },
  { icon: Target, value: "100%", label: "Practical Application" },
];

const focusAreas = [
  {
    title: "CXOs",
    description: "Strategic AI literacy for C-suite executives driving digital transformation.",
    icon: Briefcase,
    stats: "40+ CXOs trained",
  },
  {
    title: "Directors",
    description: "AI governance, risk management, and organizational change leadership.",
    icon: Shield,
    stats: "80+ Directors certified",
  },
  {
    title: "Senior Leadership",
    description: "Cross-functional AI adoption strategies and enterprise-wide scaling frameworks.",
    icon: Users,
    stats: "100+ Leaders upskilled",
  },
];

const programModules = [
  {
    title: "AI Strategy & Vision",
    description: "Develop a clear AI strategy aligned with business objectives and market opportunities.",
    icon: Target,
  },
  {
    title: "AI Governance & Ethics",
    description: "Establish responsible AI frameworks, policies, and oversight mechanisms.",
    icon: Shield,
  },
  {
    title: "Data-Driven Decision Making",
    description: "Leverage AI insights for strategic planning and competitive advantage.",
    icon: BarChart3,
  },
  {
    title: "Change Management",
    description: "Lead organizational transformation and build AI-ready culture.",
    icon: Lightbulb,
  },
  {
    title: "ROI & Business Case",
    description: "Evaluate AI investments, measure outcomes, and communicate value to stakeholders.",
    icon: DollarSign,
  },
  {
    title: "Risk & Compliance",
    description: "Navigate regulatory landscapes and manage AI-related risks effectively.",
    icon: Scale,
  },
];

const testimonials = [
  {
    name: "Michael Chen",
    role: "Chief Technology Officer",
    company: "Global Manufacturing Inc.",
    quote: "The executive program gave me the framework to confidently lead our AI transformation initiative. Within 6 months, we deployed 3 production AI systems.",
    image: testimonial1,
    result: "3 AI systems deployed",
  },
  {
    name: "Sarah Williams",
    role: "VP of Engineering",
    company: "Healthcare Systems Corp.",
    quote: "Understanding AI governance at the leadership level was critical for our compliance-driven industry. This program was exactly what our leadership team needed.",
    image: testimonial2,
    result: "Full compliance achieved",
  },
];

const ExecutiveAI = () => {
  return (
    <>
      <Helmet>
        <title>Leadership & Executive AI | ByteHubble</title>
        <meta name="description" content="Executive-level programs enabling leaders to understand, govern, and scale AI responsibly across the enterprise." />
        <link rel="canonical" href="https://bytehubble.ai/training/executive" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-20">
          {/* Hero Section with Image */}
          <section className="relative overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
              <img 
                src={heroImage} 
                alt="Executive AI Leadership" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/70" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
            </div>

            {/* Animated Effects */}
            <motion.div 
              animate={{ opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-neon-cyan/10 rounded-full blur-[150px]" 
            />

            <div className="section-container relative z-10 py-20 md:py-32">
              {/* Breadcrumb */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 text-sm text-muted-foreground mb-8"
              >
                <Link to="/training" className="hover:text-foreground transition-colors">Training</Link>
                <span>/</span>
                <span className="text-foreground">Leadership & Executive AI</span>
              </motion.div>

              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Hero Content */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", duration: 0.6 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-cyan/10 border border-neon-cyan/30 text-neon-cyan text-sm font-medium mb-6"
                  >
                    <Award className="w-4 h-4" />
                    Executive Program
                  </motion.div>
                  
                  <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                    Leadership & Executive{" "}
                    <span className="relative inline-block">
                      <span className="text-gradient">AI</span>
                      <motion.span
                        className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-neon-cyan to-primary rounded-full"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                      />
                    </span>
                  </h1>
                  <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-8">
                    Executive-level programs enabling leaders to understand, govern, and scale AI responsibly across the enterprise.
                  </p>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    {programStats.slice(0, 2).map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                        className="glass-card rounded-xl p-4 border border-border/50"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-neon-cyan/10 flex items-center justify-center">
                            <stat.icon className="w-5 h-5 text-neon-cyan" />
                          </div>
                          <div>
                            <p className="font-heading text-2xl font-bold text-foreground">{stat.value}</p>
                            <p className="text-xs text-muted-foreground">{stat.label}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Stats Cards */}
                <motion.div
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="hidden lg:block"
                >
                  <div className="grid grid-cols-2 gap-4">
                    {programStats.map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        whileHover={{ y: -4, scale: 1.02 }}
                        className="glass-card rounded-2xl p-6 border border-border/50 hover:border-neon-cyan/40 transition-all"
                      >
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-cyan/20 to-primary/20 flex items-center justify-center mb-4">
                          <stat.icon className="w-6 h-6 text-neon-cyan" />
                        </div>
                        <p className="font-heading text-3xl font-bold text-foreground mb-1">{stat.value}</p>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Focus Areas */}
          <section className="bg-card relative overflow-hidden py-20 md:py-28">
            <div className="absolute inset-0 bg-grid opacity-10" />
            
            <div className="section-container relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Designed For <span className="text-gradient">Leaders</span>
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  Tailored programs for every level of executive leadership
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {focusAreas.map((area, index) => (
                  <motion.div
                    key={area.title}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                  >
                    <motion.div 
                      whileHover={{ y: -8, scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="glass-card rounded-2xl p-8 h-full hover:border-neon-cyan/40 transition-all duration-300 group relative overflow-hidden"
                    >
                      {/* Hover glow */}
                      <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/0 to-neon-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      
                      <div className="relative z-10">
                        <div className="flex items-center justify-between mb-6">
                          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-neon-cyan/20 to-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <area.icon className="w-7 h-7 text-neon-cyan" strokeWidth={1.5} />
                          </div>
                          <motion.span
                            initial={{ opacity: 0, x: 10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 + index * 0.1 }}
                            className="text-xs font-medium text-neon-cyan bg-neon-cyan/10 px-3 py-1 rounded-full"
                          >
                            {area.stats}
                          </motion.span>
                        </div>
                        
                        <h3 className="font-heading font-bold text-foreground text-2xl mb-3">{area.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{area.description}</p>
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Program Modules */}
          <section className="bg-background relative overflow-hidden py-20 md:py-28">
            <div className="absolute inset-0 bg-dots opacity-20" />
            <motion.div 
              animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
              transition={{ duration: 8, repeat: Infinity }}
              className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px]" 
            />
            
            <div className="section-container relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="max-w-3xl mb-16"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", duration: 0.6 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6"
                >
                  <Lightbulb className="w-4 h-4" />
                  Comprehensive Curriculum
                </motion.div>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Program <span className="text-gradient">Modules</span>
                </h2>
                <p className="text-muted-foreground text-lg">
                  Comprehensive executive modules covering strategy, governance, and organizational transformation.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {programModules.map((module, index) => (
                  <motion.div
                    key={module.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                  >
                    <motion.div 
                      whileHover={{ y: -6, scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="glass-card rounded-2xl p-6 h-full hover:border-primary/40 transition-all duration-300 group"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-neon-cyan/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                          <module.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
                        </div>
                        <div>
                          <h4 className="font-heading font-semibold text-foreground text-lg mb-2">{module.title}</h4>
                          <p className="text-muted-foreground text-sm leading-relaxed">{module.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Testimonials */}
          <section className="bg-card relative overflow-hidden py-20 md:py-28">
            <div className="absolute inset-0 bg-grid opacity-10" />
            
            <div className="section-container relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Trusted by <span className="text-gradient">Enterprise Leaders</span>
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  Hear from executives who have transformed their organizations with AI
                </p>
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {testimonials.map((testimonial, index) => (
                  <motion.div
                    key={testimonial.name}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                  >
                    <motion.div 
                      whileHover={{ y: -6 }}
                      className="glass-card rounded-2xl p-8 h-full hover:border-neon-cyan/40 transition-all duration-300 relative overflow-hidden"
                    >
                      {/* Quote Icon */}
                      <Quote className="absolute top-6 right-6 w-12 h-12 text-neon-cyan/10" />
                      
                      <div className="relative z-10">
                        {/* Header with photo */}
                        <div className="flex items-center gap-4 mb-6">
                          <div className="relative">
                            <img 
                              src={testimonial.image} 
                              alt={testimonial.name}
                              className="w-16 h-16 rounded-full object-cover border-2 border-neon-cyan/30"
                            />
                            <motion.div
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 2, repeat: Infinity }}
                              className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-neon-cyan/20 flex items-center justify-center"
                            >
                              <CheckCircle2 size={14} className="text-neon-cyan" />
                            </motion.div>
                          </div>
                          <div>
                            <p className="font-heading font-bold text-foreground text-lg">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                            <p className="text-xs text-neon-cyan">{testimonial.company}</p>
                          </div>
                        </div>

                        {/* Quote */}
                        <p className="text-foreground/90 leading-relaxed mb-6 italic">
                          "{testimonial.quote}"
                        </p>

                        {/* Result Badge */}
                        <div className="flex items-center gap-2 pt-4 border-t border-border/50">
                          <TrendingUp size={16} className="text-neon-cyan" />
                          <span className="text-sm font-medium text-foreground">Result: </span>
                          <span className="text-sm text-neon-cyan font-semibold">{testimonial.result}</span>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <FinalCTA />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default ExecutiveAI;
