import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { GraduationCap, Cloud, Database, Settings, Layers, Sparkles, Lightbulb, Briefcase, CheckCircle2, Award, Users, BookOpen, Building, TrendingUp, Quote } from "lucide-react";
import { Link } from "react-router-dom";

import heroImage from "@/assets/training/institutional-hero.png";
import testimonial1 from "@/assets/training/institutional-testimonial-1.png";
import testimonial2 from "@/assets/training/institutional-testimonial-2.png";

const programStats = [
  { icon: Building, value: "50+", label: "Partner Institutions" },
  { icon: Users, value: "10,000+", label: "Students Trained" },
  { icon: Award, value: "200+", label: "Faculty Certified" },
  { icon: BookOpen, value: "35+", label: "Course Modules" },
];

const focusAreas = [
  {
    title: "Curriculum Enablement",
    description: "Industry-aligned curriculum design and integration with existing academic programs.",
    icon: BookOpen,
    stats: "35+ programs enabled",
  },
  {
    title: "Faculty Upskilling",
    description: "Train-the-trainer programs to build sustainable in-house AI and cloud expertise.",
    icon: Users,
    stats: "200+ faculty trained",
  },
  {
    title: "Industry-Ready Programs",
    description: "Bridge the gap between academic learning and enterprise-grade skill requirements.",
    icon: TrendingUp,
    stats: "92% placement rate",
  },
];

const courseCategories = [
  { icon: Cloud, name: "Cloud", outcome: "Build and manage scalable cloud infrastructure across major platforms.", credits: "4 credits" },
  { icon: Database, name: "Databases", outcome: "Design high-performance database systems for enterprise workloads.", credits: "3 credits" },
  { icon: Settings, name: "SRE / DevOps", outcome: "Implement reliability engineering practices at enterprise scale.", credits: "3 credits" },
  { icon: Layers, name: "Full Stack AI", outcome: "Develop end-to-end AI applications with production-ready architecture.", credits: "4 credits" },
  { icon: Sparkles, name: "Generative AI", outcome: "Build and deploy generative AI systems with governance and security.", credits: "4 credits" },
  { icon: Lightbulb, name: "GenAI for Entrepreneurs", outcome: "Leverage AI to accelerate product development and market entry.", credits: "2 credits" },
  { icon: Briefcase, name: "AI Product Manager", outcome: "Lead AI product strategy, roadmaps, and cross-functional execution.", status: "Coming Soon", credits: "3 credits" },
];

const testimonials = [
  {
    name: "Dr. Robert Mitchell",
    role: "Department Head, Computer Science",
    company: "National Engineering University",
    quote: "The curriculum enablement program helped us modernize our computer science program with industry-relevant AI coursework. Our students are now 3x more employable.",
    image: testimonial1,
    result: "3x student employability",
  },
  {
    name: "Dr. Lisa Chen",
    role: "Faculty Member, AI Research",
    company: "Technical Institute of Technology",
    quote: "Faculty upskilling gave our team confidence to teach cloud and AI concepts with real-world context. The hands-on approach was transformative.",
    image: testimonial2,
    result: "100% faculty certified",
  },
];

const partnerLogos = [
  "National University",
  "Tech Institute",
  "Engineering College",
  "State University",
  "Academy of Sciences",
];

const InstitutionalPrograms = () => {
  return (
    <>
      <Helmet>
        <title>Institutional AI Programs | ByteHubble</title>
        <meta name="description" content="Industry-aligned AI and cloud programs designed for universities, institutions, and large-scale academic ecosystems." />
        <link rel="canonical" href="https://bytehubble.ai/training/institutional" />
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
                alt="Institutional AI Programs" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/70" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
            </div>

            {/* Animated Effects */}
            <motion.div 
              animate={{ opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[150px]" 
            />
            <motion.div 
              animate={{ opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 6, repeat: Infinity, delay: 1 }}
              className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-neon-purple/10 rounded-full blur-[120px]" 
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
                <span className="text-foreground">Institutional Programs</span>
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
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent text-sm font-medium mb-6"
                  >
                    <GraduationCap className="w-4 h-4" />
                    Academic Excellence
                  </motion.div>
                  
                  <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                    Institutional{" "}
                    <span className="relative inline-block">
                      <span className="text-gradient">Programs</span>
                      <motion.span
                        className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-accent to-neon-purple rounded-full"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                      />
                    </span>
                  </h1>
                  <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-8">
                    Industry-aligned AI and cloud programs designed for universities, institutions, and large-scale academic ecosystems.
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
                          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                            <stat.icon className="w-5 h-5 text-accent" />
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
                        className="glass-card rounded-2xl p-6 border border-border/50 hover:border-accent/40 transition-all"
                      >
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/20 to-neon-purple/20 flex items-center justify-center mb-4">
                          <stat.icon className="w-6 h-6 text-accent" />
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

          {/* Partner Institutions Strip */}
          <section className="bg-card/50 border-y border-border/50 py-8">
            <div className="section-container">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="flex flex-wrap items-center justify-center gap-8 md:gap-12"
              >
                <span className="text-sm text-muted-foreground font-medium">Trusted by:</span>
                {partnerLogos.map((logo, index) => (
                  <motion.span
                    key={logo}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="text-foreground/60 font-medium text-sm hover:text-foreground transition-colors"
                  >
                    {logo}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </section>

          {/* Focus Areas */}
          <section className="bg-background relative overflow-hidden py-20 md:py-28">
            <div className="absolute inset-0 bg-dots opacity-20" />
            <motion.div 
              animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
              transition={{ duration: 8, repeat: Infinity }}
              className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[150px]" 
            />
            
            <div className="section-container relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Our <span className="text-gradient">Focus Areas</span>
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  Comprehensive programs designed for academic excellence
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
                      className="glass-card rounded-2xl p-8 h-full hover:border-accent/40 transition-all duration-300 group relative overflow-hidden"
                    >
                      {/* Hover glow */}
                      <div className="absolute inset-0 bg-gradient-to-br from-accent/0 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      
                      <div className="relative z-10">
                        <div className="flex items-center justify-between mb-6">
                          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent/20 to-neon-purple/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <area.icon className="w-7 h-7 text-accent" strokeWidth={1.5} />
                          </div>
                          <motion.span
                            initial={{ opacity: 0, x: 10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 + index * 0.1 }}
                            className="text-xs font-medium text-accent bg-accent/10 px-3 py-1 rounded-full"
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

          {/* Course Categories */}
          <section className="bg-card relative overflow-hidden py-20 md:py-28">
            <div className="absolute inset-0 bg-grid opacity-10" />
            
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
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-purple/10 border border-neon-purple/30 text-neon-purple text-sm font-medium mb-6"
                >
                  <Layers className="w-4 h-4" />
                  Academic Curriculum
                </motion.div>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Training <span className="text-gradient">Areas</span>
                </h2>
                <p className="text-muted-foreground text-lg">
                  Comprehensive programs spanning cloud infrastructure, AI systems, and enterprise operations.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {courseCategories.map((category, index) => (
                  <motion.div
                    key={category.name}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                  >
                    <motion.div 
                      whileHover={{ y: -6, scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="glass-card rounded-2xl p-6 h-full hover:border-accent/40 transition-all duration-300 group"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/20 to-neon-purple/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <category.icon className="w-6 h-6 text-accent" strokeWidth={1.5} />
                        </div>
                        {category.status === "Coming Soon" ? (
                          <span className="text-[10px] px-2 py-1 rounded-full bg-neon-purple/10 text-neon-purple border border-neon-purple/20 font-medium">
                            Soon
                          </span>
                        ) : (
                          <span className="text-[10px] px-2 py-1 rounded-full bg-accent/10 text-accent font-medium">
                            {category.credits}
                          </span>
                        )}
                      </div>
                      <h4 className="font-heading font-semibold text-foreground text-lg mb-2">{category.name}</h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">{category.outcome}</p>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Testimonials */}
          <section className="bg-background relative overflow-hidden py-20 md:py-28">
            <div className="absolute inset-0 bg-dots opacity-20" />
            
            <div className="section-container relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Trusted by <span className="text-gradient">Academic Leaders</span>
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  Hear from institutions that have transformed their academic programs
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
                      className="glass-card rounded-2xl p-8 h-full hover:border-accent/40 transition-all duration-300 relative overflow-hidden"
                    >
                      {/* Quote Icon */}
                      <Quote className="absolute top-6 right-6 w-12 h-12 text-accent/10" />
                      
                      <div className="relative z-10">
                        {/* Header with photo */}
                        <div className="flex items-center gap-4 mb-6">
                          <div className="relative">
                            <img 
                              src={testimonial.image} 
                              alt={testimonial.name}
                              className="w-16 h-16 rounded-full object-cover border-2 border-accent/30"
                            />
                            <motion.div
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 2, repeat: Infinity }}
                              className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center"
                            >
                              <CheckCircle2 size={14} className="text-accent" />
                            </motion.div>
                          </div>
                          <div>
                            <p className="font-heading font-bold text-foreground text-lg">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                            <p className="text-xs text-accent">{testimonial.company}</p>
                          </div>
                        </div>

                        {/* Quote */}
                        <p className="text-foreground/90 leading-relaxed mb-6 italic">
                          "{testimonial.quote}"
                        </p>

                        {/* Result Badge */}
                        <div className="flex items-center gap-2 pt-4 border-t border-border/50">
                          <TrendingUp size={16} className="text-accent" />
                          <span className="text-sm font-medium text-foreground">Result: </span>
                          <span className="text-sm text-accent font-semibold">{testimonial.result}</span>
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

export default InstitutionalPrograms;
