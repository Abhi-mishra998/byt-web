import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FinalCTA } from "@/components/sections/FinalCTA";
import {
  Building2,
  Cloud,
  Database,
  Settings,
  Layers,
  Sparkles,
  Lightbulb,
  Briefcase,
  CheckCircle2,
  Award,
  Users,
  Clock,
  Target,
  TrendingUp,
  Code,
  Quote,
  Rocket,
  Brain,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

import heroImage from "@/assets/training/corporate-hero.png";
import testimonial1 from "@/assets/training/corporate-testimonial-1.png";
import testimonial2 from "@/assets/training/corporate-testimonial-2.png";

const programStats = [
  { icon: Users, value: "5,000+", label: "Engineers Trained" },
  { icon: Award, value: "98%", label: "Completion Rate" },
  { icon: Clock, value: "120+", label: "Training Hours" },
  { icon: Target, value: "50+", label: "Enterprise Clients" },
];

const focusAreas = [
  {
    title: "Engineering Teams",
    description:
      "Hands-on AI and cloud training for developers, architects, and technical leads.",
    icon: Code,
    stats: "3,000+ trained",
  },
  {
    title: "Platform Teams",
    description:
      "Infrastructure automation, observability, and scalable platform engineering practices.",
    icon: Settings,
    stats: "1,200+ certified",
  },
  {
    title: "Product & Data Teams",
    description:
      "Data-driven product development, analytics, and AI-powered decision making.",
    icon: TrendingUp,
    stats: "800+ upskilled",
  },
];

const courseCategories = [
  {
    icon: Cloud,
    name: "Cloud",
    outcome:
      "Build and manage scalable cloud infrastructure across major platforms.",
    hours: "40+ hrs",
  },
  {
    icon: Database,
    name: "Databases",
    outcome:
      "Design high-performance database systems for enterprise workloads.",
    hours: "32+ hrs",
  },
  {
    icon: Settings,
    name: "SRE / DevOps",
    outcome: "Implement reliability engineering practices at enterprise scale.",
    hours: "36+ hrs",
  },
  {
    icon: Layers,
    name: "Full Stack AI",
    outcome:
      "Develop end-to-end AI applications with production-ready architecture.",
    hours: "48+ hrs",
  },
  {
    icon: Sparkles,
    name: "Generative AI",
    outcome:
      "Build and deploy generative AI systems with governance and security.",
    hours: "40+ hrs",
    link: "/training/corporate/enterprise-generative-ai",
  },
  {
    icon: Lightbulb,
    name: "GenAI for Entrepreneurs",
    outcome: "Leverage AI to accelerate product development and market entry.",
    hours: "24+ hrs",
  },
  {
    icon: Briefcase,
    name: "AI Product Manager",
    outcome:
      "Lead AI product strategy, roadmaps, and cross-functional execution.",
    status: "Coming Soon",
    hours: "32+ hrs",
  },
];

const testimonials = [
  {
    name: "Alex Rodriguez",
    role: "Cloud Engineer",
    company: "Enterprise Technology Inc.",
    quote:
      "Applied cloud architecture patterns immediately to optimize our multi-region deployment strategy. Reduced infrastructure costs by 35% within the first quarter.",
    image: testimonial1,
    result: "35% cost reduction",
  },
  {
    name: "Emily Zhang",
    role: "Site Reliability Engineer",
    company: "Global Financial Services",
    quote:
      "The SRE program transformed how our team approaches incident management and system reliability. Our MTTR improved by 60%.",
    image: testimonial2,
    result: "60% faster MTTR",
  },
];

const CorporateTraining = () => {
  return (
    <>
      <Helmet>
        <title>Corporate AI Training | ByteHubble</title>
        <meta
          name="description"
          content="Customized, role-based AI and cloud training programs aligned with enterprise systems, security requirements, and business outcomes."
        />
        <link rel="canonical" href="https://bytehubble.ai/training/corporate" />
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
                alt="Corporate AI Training"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/70" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
            </div>

            {/* Animated Effects */}
            <motion.div
              animate={{ opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px]"
            />

            <div className="section-container relative z-10 py-20 md:py-32">
              {/* Breadcrumb */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
                <Link
                  to="/training"
                  className="hover:text-foreground transition-colors">
                  Training
                </Link>
                <span>/</span>
                <span className="text-foreground">Corporate Training</span>
              </motion.div>

              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Hero Content */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", duration: 0.6 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6">
                    <Building2 className="w-4 h-4" />
                    Enterprise Program
                  </motion.div>

                  <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                    Corporate{" "}
                    <span className="relative inline-block">
                      <span className="text-gradient">AI Training</span>
                      <motion.span
                        className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent rounded-full"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                      />
                    </span>
                  </h1>
                  <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-8">
                    Customized, role-based AI and cloud training programs
                    aligned with enterprise systems, security requirements, and
                    business outcomes.
                  </p>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    {programStats.slice(0, 2).map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                        className="glass-card rounded-xl p-4 border border-border/50">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <stat.icon className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-heading text-2xl font-bold text-foreground">
                              {stat.value}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {stat.label}
                            </p>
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
                  className="hidden lg:block">
                  <div className="grid grid-cols-2 gap-4">
                    {programStats.map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        whileHover={{ y: -4, scale: 1.02 }}
                        className="glass-card rounded-2xl p-6 border border-border/50 hover:border-primary/40 transition-all">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4">
                          <stat.icon className="w-6 h-6 text-primary" />
                        </div>
                        <p className="font-heading text-3xl font-bold text-foreground mb-1">
                          {stat.value}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {stat.label}
                        </p>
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
                className="text-center mb-16">
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Tailored for <span className="text-gradient">Your Teams</span>
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  Role-based training programs designed for maximum impact
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {focusAreas.map((area, index) => (
                  <motion.div
                    key={area.title}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}>
                    <motion.div
                      whileHover={{ y: -8, scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="glass-card rounded-2xl p-8 h-full hover:border-primary/40 transition-all duration-300 group relative overflow-hidden">
                      {/* Hover glow */}
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />

                      <div className="relative z-10">
                        <div className="flex items-center justify-between mb-6">
                          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <area.icon
                              className="w-7 h-7 text-primary"
                              strokeWidth={1.5}
                            />
                          </div>
                          <motion.span
                            initial={{ opacity: 0, x: 10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 + index * 0.1 }}
                            className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                            {area.stats}
                          </motion.span>
                        </div>

                        <h3 className="font-heading font-bold text-foreground text-2xl mb-3">
                          {area.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {area.description}
                        </p>
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Featured Course */}
          <section className="bg-background relative overflow-hidden py-16 md:py-20">
            <motion.div
              animate={{ opacity: [0.1, 0.2, 0.1] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10"
            />

            <div className="section-container relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-4">
                  <Rocket className="w-4 h-4" />
                  Featured Program
                </div>
              </motion.div>

              <Link to="/training/corporate/enterprise-generative-ai">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -6, scale: 1.01 }}
                  className="glass-card rounded-3xl p-8 md:p-10 border-2 border-primary/30 hover:border-primary/60 transition-all duration-300 cursor-pointer group overflow-hidden relative">
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="relative z-10 grid lg:grid-cols-3 gap-8 items-center">
                    <div className="lg:col-span-2">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                          <Brain className="w-7 h-7 text-primary-foreground" />
                        </div>
                        <div>
                          <span className="text-xs text-primary font-medium bg-primary/10 px-2 py-1 rounded-full">
                            Flagship Course
                          </span>
                          <h3 className="font-heading font-bold text-foreground text-2xl md:text-3xl mt-1">
                            Enterprise Generative AI Engineering
                          </h3>
                        </div>
                      </div>

                      <p className="text-muted-foreground text-lg mb-6">
                        From LLM foundations to production-grade RAG, Agents,
                        and enterprise AI systems. Build scalable, secure, and
                        reliable AI applications.
                      </p>

                      <div className="flex flex-wrap gap-3">
                        {[
                          "LLM Foundations",
                          "RAG Systems",
                          "AI Agents",
                          "Multi-Agent Workflows",
                          "Production Deployment",
                        ].map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 rounded-full bg-secondary/50 text-secondary-foreground text-sm">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col items-start lg:items-end gap-4">
                      <div className="flex items-center gap-6 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-primary" />
                          <span>80+ Hours</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Target className="w-4 h-4 text-primary" />
                          <span>10 Modules</span>
                        </div>
                      </div>

                      <Button size="lg" variant="hero" className="group/btn">
                        View Course Details
                        <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              </Link>
            </div>
          </section>

          {/* Course Categories */}
          <section className="bg-card relative overflow-hidden py-20 md:py-28">
            <div className="absolute inset-0 bg-dots opacity-20" />
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
              transition={{ duration: 8, repeat: Infinity }}
              className="absolute top-0 left-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[150px]"
            />

            <div className="section-container relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="max-w-3xl mb-16">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", duration: 0.6 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent text-sm font-medium mb-6">
                  <Layers className="w-4 h-4" />
                  Comprehensive Curriculum
                </motion.div>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Training <span className="text-gradient">Areas</span>
                </h2>
                <p className="text-muted-foreground text-lg">
                  Comprehensive programs spanning cloud infrastructure, AI
                  systems, and enterprise operations.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {courseCategories.map((category, index) => (
                  <motion.div
                    key={category.name}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}>
                    <motion.div
                      whileHover={{ y: -6, scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="glass-card rounded-2xl p-6 h-full hover:border-primary/40 transition-all duration-300 group">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <category.icon
                            className="w-6 h-6 text-primary"
                            strokeWidth={1.5}
                          />
                        </div>
                        {category.status === "Coming Soon" ? (
                          <span className="text-[10px] px-2 py-1 rounded-full bg-accent/10 text-accent border border-accent/20 font-medium">
                            Soon
                          </span>
                        ) : (
                          <span className="text-[10px] px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">
                            {category.hours}
                          </span>
                        )}
                      </div>
                      <h4 className="font-heading font-semibold text-foreground text-lg mb-2">
                        {category.name}
                      </h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {category.outcome}
                      </p>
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
                className="text-center mb-16">
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Trusted by{" "}
                  <span className="text-gradient">Enterprise Teams</span>
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  Real results from engineers and teams who completed our
                  programs
                </p>
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {testimonials.map((testimonial, index) => (
                  <motion.div
                    key={testimonial.name}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}>
                    <motion.div
                      whileHover={{ y: -6 }}
                      className="glass-card rounded-2xl p-8 h-full hover:border-primary/40 transition-all duration-300 relative overflow-hidden">
                      {/* Quote Icon */}
                      <Quote className="absolute top-6 right-6 w-12 h-12 text-primary/10" />

                      <div className="relative z-10">
                        {/* Header with photo */}
                        <div className="flex items-center gap-4 mb-6">
                          <div className="relative">
                            <img
                              src={testimonial.image}
                              alt={testimonial.name}
                              className="w-16 h-16 rounded-full object-cover border-2 border-primary/30"
                            />
                            <motion.div
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 2, repeat: Infinity }}
                              className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                              <CheckCircle2
                                size={14}
                                className="text-primary"
                              />
                            </motion.div>
                          </div>
                          <div>
                            <p className="font-heading font-bold text-foreground text-lg">
                              {testimonial.name}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {testimonial.role}
                            </p>
                            <p className="text-xs text-primary">
                              {testimonial.company}
                            </p>
                          </div>
                        </div>

                        {/* Quote */}
                        <p className="text-foreground/90 leading-relaxed mb-6 italic">
                          "{testimonial.quote}"
                        </p>

                        {/* Result Badge */}
                        <div className="flex items-center gap-2 pt-4 border-t border-border/50">
                          <TrendingUp size={16} className="text-primary" />
                          <span className="text-sm font-medium text-foreground">
                            Result:{" "}
                          </span>
                          <span className="text-sm text-primary font-semibold">
                            {testimonial.result}
                          </span>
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

export default CorporateTraining;
