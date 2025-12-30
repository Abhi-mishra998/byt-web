import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Quote, 
  Star, 
  Building2, 
  Landmark, 
  HeartPulse, 
  Server, 
  Shield,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  TrendingUp,
  Users,
  Clock
} from "lucide-react";

const testimonials = [
  {
    id: 1,
    quote: "ByteHubble transformed our entire data infrastructure. We reduced cloud costs by 45% while improving system performance by 3x. Their enterprise expertise is unmatched.",
    author: "Sarah Chen",
    role: "CTO",
    company: "Global Finance Corp",
    industry: "Financial Services",
    icon: Landmark,
    avatar: "SC",
    metrics: { costSaved: "$8.2M", performance: "+340%", timeline: "6 months" },
    rating: 5,
  },
  {
    id: 2,
    quote: "The AI agents ByteHubble built for us process over 10 million transactions daily with 99.99% accuracy. They delivered production-grade AI systems that actually work at scale.",
    author: "Michael Rodriguez",
    role: "VP of Engineering",
    company: "TechScale Solutions",
    industry: "Technology",
    icon: Server,
    avatar: "MR",
    metrics: { transactions: "10M+/day", accuracy: "99.99%", timeline: "4 months" },
    rating: 5,
  },
  {
    id: 3,
    quote: "Their healthcare AI solutions helped us reduce patient wait times by 60% and improve diagnostic accuracy. ByteHubble understands regulated industries like no other.",
    author: "Dr. Emily Watson",
    role: "Chief Digital Officer",
    company: "MedCare Health Systems",
    industry: "Healthcare",
    icon: HeartPulse,
    avatar: "EW",
    metrics: { waitTime: "-60%", accuracy: "+45%", timeline: "8 months" },
    rating: 5,
  },
  {
    id: 4,
    quote: "We needed enterprise-grade security with government compliance. ByteHubble delivered a zero-trust architecture that passed all federal audits on the first attempt.",
    author: "James Thompson",
    role: "CISO",
    company: "SecureCloud Inc",
    industry: "Government",
    icon: Shield,
    avatar: "JT",
    metrics: { compliance: "100%", incidents: "Zero", timeline: "5 months" },
    rating: 5,
  },
];

const caseStudies = [
  {
    title: "Fortune 500 Bank Digital Transformation",
    industry: "Financial Services",
    challenge: "Legacy systems causing $12M annual losses",
    solution: "Cloud-native architecture with AI fraud detection",
    results: ["45% cost reduction", "3x faster processing", "99.9% uptime"],
    icon: Landmark,
  },
  {
    title: "Healthcare AI Platform Deployment",
    industry: "Healthcare",
    challenge: "Manual diagnostic processes causing delays",
    solution: "ML-powered clinical decision support system",
    results: ["60% faster diagnosis", "40% reduced errors", "HIPAA compliant"],
    icon: HeartPulse,
  },
  {
    title: "Government Cloud Modernization",
    industry: "Government",
    challenge: "Outdated infrastructure with security vulnerabilities",
    solution: "Zero-trust multi-cloud architecture",
    results: ["100% audit compliance", "70% cost savings", "24/7 monitoring"],
    icon: Shield,
  },
];

export const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 bg-card/50 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid opacity-10" />
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px]" 
      />
      <motion.div 
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 12, repeat: Infinity, delay: 2 }}
        className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[120px]" 
      />

      <div className="section-container relative z-10">
        {/* Header */}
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
            <Quote className="w-4 h-4" />
            Client Success Stories
          </motion.div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Trusted by <span className="text-gradient">Industry Leaders</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            See how enterprises across industries achieve measurable results with ByteHubble
          </p>
        </motion.div>

        {/* Main Testimonial Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto mb-16"
        >
          <div className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden">
            {/* Background Quote Icon */}
            <Quote className="absolute top-8 right-8 w-24 h-24 text-primary/5" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
              >
                {/* Stars */}
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-xl md:text-2xl text-foreground font-medium leading-relaxed mb-8">
                  "{testimonials[activeIndex].quote}"
                </blockquote>

                {/* Author Info */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-neon-cyan flex items-center justify-center text-primary-foreground font-bold text-lg">
                      {testimonials[activeIndex].avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{testimonials[activeIndex].author}</p>
                      <p className="text-sm text-muted-foreground">{testimonials[activeIndex].role}</p>
                      <div className="flex items-center gap-2 mt-1">
                        {(() => {
                          const IconComponent = testimonials[activeIndex].icon;
                          return <IconComponent className="w-4 h-4 text-primary" />;
                        })()}
                        <span className="text-sm text-primary font-medium">{testimonials[activeIndex].company}</span>
                      </div>
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="flex items-center gap-4 md:gap-6">
                    {Object.entries(testimonials[activeIndex].metrics).map(([key, value], i) => (
                      <div key={key} className="text-center">
                        <p className="font-heading text-xl font-bold text-gradient">{value}</p>
                        <p className="text-xs text-muted-foreground capitalize">{key.replace(/([A-Z])/g, " $1").trim()}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-border/50">
              <div className="flex items-center gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === activeIndex ? "bg-primary w-8" : "bg-border hover:bg-primary/50"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={prevTestimonial}
                  className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <ChevronLeft size={20} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={nextTestimonial}
                  className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <ChevronRight size={20} />
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Client Logos Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-center text-sm text-muted-foreground mb-6">Trusted by enterprises worldwide</p>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {testimonials.map((t, index) => {
              const IconComponent = t.icon;
              return (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                  className={`flex items-center gap-3 px-6 py-3 rounded-xl border transition-all cursor-pointer ${
                    index === activeIndex 
                      ? "bg-primary/10 border-primary/40" 
                      : "bg-card/50 border-border/50 hover:border-primary/30"
                  }`}
                  onClick={() => setActiveIndex(index)}
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    index === activeIndex ? "bg-primary/20" : "bg-secondary"
                  }`}>
                    <IconComponent className={`w-5 h-5 ${index === activeIndex ? "text-primary" : "text-muted-foreground"}`} />
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">{t.company}</p>
                    <p className="text-xs text-muted-foreground">{t.industry}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Case Study Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="font-heading text-2xl font-bold text-foreground mb-2">Case Study Highlights</h3>
              <p className="text-muted-foreground">Real-world enterprise transformations</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.02, x: 5 }}
              className="hidden md:flex items-center gap-2 text-primary font-medium"
            >
              View All Case Studies
              <ArrowUpRight size={16} />
            </motion.button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {caseStudies.map((study, index) => {
              const StudyIcon = study.icon;
              return (
                <motion.div
                  key={study.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="glass-card rounded-2xl p-6 group hover:border-primary/40 transition-all"
                >
                  {/* Icon & Industry */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <StudyIcon className="w-6 h-6 text-primary" />
                    </div>
                    <span className="text-xs px-3 py-1 rounded-full bg-secondary text-muted-foreground">{study.industry}</span>
                  </div>

                  {/* Title */}
                  <h4 className="font-heading text-lg font-semibold text-foreground mb-4 group-hover:text-primary transition-colors">
                    {study.title}
                  </h4>

                  {/* Challenge & Solution */}
                  <div className="space-y-3 mb-4">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Challenge</p>
                      <p className="text-sm text-foreground/80">{study.challenge}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Solution</p>
                      <p className="text-sm text-foreground/80">{study.solution}</p>
                    </div>
                  </div>

                  {/* Results */}
                  <div className="pt-4 border-t border-border/50">
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-2">Results</p>
                    <div className="flex flex-wrap gap-2">
                      {study.results.map((result, i) => (
                        <span key={i} className="text-xs px-2 py-1 rounded-lg bg-green-500/10 text-green-500 font-medium">
                          {result}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { icon: Users, value: "50+", label: "Enterprise Clients" },
            { icon: TrendingUp, value: "$40M+", label: "Client Savings" },
            { icon: Clock, value: "18+", label: "Years Experience" },
            { icon: Star, value: "4.9/5", label: "Client Rating" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-6 rounded-xl bg-card/50 border border-border/50"
            >
              <stat.icon className="w-6 h-6 text-primary mx-auto mb-3" />
              <p className="font-heading text-2xl font-bold text-gradient">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};