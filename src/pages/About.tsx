import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ContactModal } from "@/components/ContactModal";
import {
  Target,
  Shield,
  Layers,
  Database,
  Handshake,
  Award,
  Building2,
  Globe,
  TrendingUp,
  Zap,
  Users,
  CheckCircle2,
} from "lucide-react";

import heroImage from "@/assets/about/about-hero.png";
import missionBg from "@/assets/about/mission-bg.png";
import visionBg from "@/assets/about/vision-bg.png";
import founderBg from "@/assets/founder-bg.png";

const values = [
  {
    icon: Award,
    title: "Engineering Excellence",
    description: "Engineering excellence over shortcuts",
    color: "primary",
  },
  {
    icon: Shield,
    title: "Security by Design",
    description: "Security and governance by design",
    color: "neon-cyan",
  },
  {
    icon: Layers,
    title: "Scalable Systems",
    description: "Scalable systems, not quick fixes",
    color: "accent",
  },
  {
    icon: Database,
    title: "Data-Driven",
    description: "Data-driven decision making",
    color: "neon-purple",
  },
  {
    icon: Handshake,
    title: "Long-Term Partnerships",
    description: "Long-term partnerships over transactions",
    color: "primary",
  },
];

const leadershipStats = [
  { value: "20+", label: "Years Experience", icon: TrendingUp },
  { value: "$40M+", label: "Cost Optimization", icon: Zap },
  { value: "Fortune 500", label: "Enterprise Clients", icon: Building2 },
  { value: "Gov. of India", label: "Advisory Roles", icon: Users },
];

const achievements = [
  "Led digital transformation for 50+ enterprises globally",
  "Architected AI systems processing 10M+ daily transactions",
  "Built and scaled products across AI, Blockchain, and FinTech",
  "Advisor to Government of India digital initiatives",
];

const About = () => {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <>
      <Helmet>
        <title>About ByteHubble | Enterprise AI & Cloud Infrastructure</title>
        <meta
          name="description"
          content="ByteHubble is an enterprise AI, Data, and Cloud Infrastructure company helping organizations design, build, and scale intelligent digital systems."
        />
        <meta
          name="keywords"
          content="Enterprise AI, Cloud Infrastructure, Data Engineering, Digital Transformation, AI Architecture"
        />

        <meta property="og:title" content="About ByteHubble" />
        <meta
          property="og:description"
          content="Enterprise AI, Data, and Cloud Infrastructure company building scalable, secure digital systems."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://bytehubble.ai/about" />

        <link rel="canonical" href="https://bytehubble.ai/about" />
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
                alt="ByteHubble Headquarters"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/60" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/70" />
            </div>

            {/* Animated Effects */}
            <motion.div
              animate={{ opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px]"
            />

            {/* Floating Particles */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-primary/60 rounded-full"
                style={{
                  left: `${15 + i * 10}%`,
                  top: `${20 + (i % 3) * 25}%`,
                }}
                animate={{
                  y: [-20, 20, -20],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: 3 + i * 0.5,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}

            <div className="section-container relative z-10 py-24 md:py-36">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-4xl">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", duration: 0.6 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6">
                  <Building2 className="w-4 h-4" />
                  Company
                </motion.div>

                <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                  About{" "}
                  <span className="relative inline-block">
                    <span className="text-gradient">ByteHubble</span>
                    <motion.span
                      className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent rounded-full"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                    />
                  </span>
                </h1>
                <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-3xl">
                  ByteHubble is an enterprise AI, Data, and Cloud Infrastructure
                  company helping organizations design, build, and scale
                  intelligent digital systems.
                </p>
              </motion.div>
            </div>
          </section>

          {/* Mission Section */}
          <section className="relative py-20 md:py-28 overflow-hidden">
            <div className="absolute inset-0 bg-card" />
            <div className="absolute inset-0 bg-grid opacity-10" />

            <div className="section-container relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}>
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  {/* Mission Content */}
                  <div>
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", duration: 0.6 }}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent text-sm font-medium mb-6">
                      <Target className="w-4 h-4" />
                      Our Mission
                    </motion.div>
                    <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
                      Empowering Digital{" "}
                      <span className="text-gradient">Transformation</span>
                    </h2>
                    <p className="text-foreground/90 text-xl leading-relaxed mb-8">
                      Empowering startups, enterprises, and institutions to
                      build scalable, secure, and data-driven products through
                      innovation, strategy, and AI excellence.
                    </p>

                    {/* Mission Stats */}
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        { value: "50+", label: "Enterprises" },
                        { value: "15+", label: "Countries" },
                        { value: "99.9%", label: "Uptime" },
                      ].map((stat, index) => (
                        <motion.div
                          key={stat.label}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.2 + index * 0.1 }}
                          className="text-center">
                          <p className="font-heading text-2xl font-bold text-primary">
                            {stat.value}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {stat.label}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Mission Image */}
                  <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="relative">
                    <div className="relative rounded-2xl overflow-hidden">
                      <img
                        src={missionBg}
                        alt="AI Network"
                        className="w-full h-80 object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                    </div>
                    {/* Floating Badge */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 }}
                      className="absolute -bottom-6 -left-6 glass-card rounded-2xl p-4 border border-border/50">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                          <Zap className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <p className="font-heading font-bold text-foreground">
                            AI-First
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Approach
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Leadership Section */}
          <section className="relative py-20 md:py-28 overflow-hidden">
            <div className="absolute inset-0 bg-background" />
            <div className="absolute inset-0 bg-dots opacity-20" />
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
              transition={{ duration: 8, repeat: Infinity }}
              className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px]"
            />

            <div className="section-container relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16">
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Leadership with{" "}
                  <span className="text-gradient">Proven Impact</span>
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  Guided by experience building and scaling enterprise systems
                  globally
                </p>
              </motion.div>

              <div className="grid lg:grid-cols-5 gap-8">
                {/* Leader Image & Info */}
                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="lg:col-span-2">
                  <div className="glass-card rounded-2xl overflow-hidden">
                    <div className="relative">
                      <img
                        src={founderBg}
                        alt="Suresh Babu Avula"
                        className="w-full aspect-[4/5] object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />

                      {/* Name overlay */}
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <h3 className="font-heading text-2xl font-bold text-foreground mb-1">
                          Suresh Babu Avula
                        </h3>
                        <p className="text-primary font-medium">
                          Founder & CEO
                        </p>
                        <p className="text-muted-foreground text-sm">
                          ByteHubble Pvt. Ltd.
                        </p>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="p-6 pt-0">
                      <div className="flex flex-wrap gap-2 mt-4">
                        {[
                          "Enterprise AI Architect",
                          "Fractional CTO",
                          "Tech Entrepreneur",
                        ].map((tag) => (
                          <span
                            key={tag}
                            className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Bio & Stats */}
                <motion.div
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="lg:col-span-3">
                  <div className="glass-card rounded-2xl p-8 h-full">
                    <p className="text-foreground/90 leading-relaxed mb-6">
                      Tech entrepreneur and enterprise AI architect with 18+
                      years of experience leading digital transformation, AI,
                      and multi-cloud data strategies. Built and scaled products
                      across AI, Blockchain, and FinTech.
                    </p>
                    <p className="text-foreground/90 leading-relaxed mb-8">
                      Delivered $40+ Million in cloud and infrastructure cost
                      optimization globally. Advisor to Government of India
                      initiatives and Fortune 500 enterprises.
                    </p>

                    {/* Achievements */}
                    <div className="mb-8">
                      <h4 className="font-heading font-semibold text-foreground mb-4">
                        Key Achievements
                      </h4>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {achievements.map((achievement, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 + index * 0.1 }}
                            className="flex items-start gap-2">
                            <CheckCircle2
                              size={16}
                              className="text-primary mt-0.5 shrink-0"
                            />
                            <span className="text-sm text-muted-foreground">
                              {achievement}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {leadershipStats.map((stat, index) => (
                        <motion.div
                          key={stat.label}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.4 + index * 0.1 }}
                          whileHover={{ y: -4, scale: 1.02 }}
                          className="p-4 rounded-xl bg-secondary/30 border border-border/50 text-center hover:border-primary/40 transition-all">
                          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-2">
                            <stat.icon className="w-4 h-4 text-primary" />
                          </div>
                          <p className="font-heading font-bold text-lg text-primary mb-1">
                            {stat.value}
                          </p>
                          <p className="text-muted-foreground text-xs">
                            {stat.label}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Vision Section */}
          <section className="relative py-20 md:py-28 overflow-hidden">
            <div className="absolute inset-0 bg-card" />
            <div className="absolute inset-0 bg-grid opacity-10" />

            <div className="section-container relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-16">
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Our Vision & <span className="text-gradient">Values</span>
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl">
                  The principles that guide how we build and partner
                </p>
              </motion.div>

              {/* Vision Card with Image */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12">
                <div className="glass-card rounded-2xl overflow-hidden">
                  <div className="grid lg:grid-cols-2">
                    <div className="relative h-64 lg:h-auto">
                      <img
                        src={visionBg}
                        alt="Global Vision"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card lg:bg-gradient-to-r lg:from-transparent lg:to-card" />
                    </div>
                    <div className="p-8 md:p-12 flex flex-col justify-center">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                          <Globe
                            className="w-6 h-6 text-accent"
                            strokeWidth={1.5}
                          />
                        </div>
                        <h3 className="font-heading text-xl font-semibold text-foreground">
                          Vision
                        </h3>
                      </div>
                      <p className="text-foreground/90 text-xl md:text-2xl leading-relaxed font-light">
                        To become a trusted global partner for building
                        intelligent, secure, and scalable AI-driven enterprises.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Values Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                {values.map((value, index) => (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}>
                    <motion.div
                      whileHover={{ y: -8, scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="glass-card rounded-2xl p-6 h-full hover:border-primary/40 transition-all duration-300 group">
                      <div
                        className={`w-12 h-12 rounded-xl bg-${value.color}/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                        <value.icon
                          className={`w-6 h-6 text-${value.color}`}
                          strokeWidth={1.5}
                        />
                      </div>
                      <h4 className="font-heading font-semibold text-foreground mb-2">
                        {value.title}
                      </h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {value.description}
                      </p>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Closing CTA */}
          <section className="relative py-20 md:py-28 overflow-hidden">
            <div className="absolute inset-0 bg-background" />
            <motion.div
              animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px]"
            />

            <div className="section-container relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center max-w-3xl mx-auto">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", duration: 0.6 }}
                  className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 mx-auto">
                  <TrendingUp
                    className="w-8 h-8 text-primary"
                    strokeWidth={1.5}
                  />
                </motion.div>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Ready to <span className="text-gradient">Partner</span>?
                </h2>
                <p className="text-foreground/90 text-xl leading-relaxed mb-8">
                  ByteHubble partners with organizations that take AI, data, and
                  infrastructure seriously.
                </p>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}>
                  <button
                    type="button"
                    onClick={() => setIsContactOpen(true)}
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors">
                    Get in Touch
                    <TrendingUp size={18} />
                  </button>
                </motion.div>
              </motion.div>
            </div>
          </section>
        </main>
        <Footer />

        <ContactModal open={isContactOpen} onOpenChange={setIsContactOpen} />
      </div>
    </>
  );
};

export default About;
