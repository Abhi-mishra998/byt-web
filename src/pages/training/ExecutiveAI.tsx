import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Users, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const focusAreas = [
  {
    title: "CXOs",
    description: "Strategic AI literacy for C-suite executives driving digital transformation.",
  },
  {
    title: "Directors",
    description: "AI governance, risk management, and organizational change leadership.",
  },
  {
    title: "Senior Leadership",
    description: "Cross-functional AI adoption strategies and enterprise-wide scaling frameworks.",
  },
];

const programModules = [
  {
    title: "AI Strategy & Vision",
    description: "Develop a clear AI strategy aligned with business objectives and market opportunities.",
  },
  {
    title: "AI Governance & Ethics",
    description: "Establish responsible AI frameworks, policies, and oversight mechanisms.",
  },
  {
    title: "Data-Driven Decision Making",
    description: "Leverage AI insights for strategic planning and competitive advantage.",
  },
  {
    title: "Change Management",
    description: "Lead organizational transformation and build AI-ready culture.",
  },
  {
    title: "ROI & Business Case",
    description: "Evaluate AI investments, measure outcomes, and communicate value to stakeholders.",
  },
  {
    title: "Risk & Compliance",
    description: "Navigate regulatory landscapes and manage AI-related risks effectively.",
  },
];

const testimonials = [
  {
    role: "Chief Technology Officer",
    company: "Global Manufacturing",
    quote: "The executive program gave me the framework to confidently lead our AI transformation initiative.",
  },
  {
    role: "VP of Engineering",
    company: "Healthcare Systems",
    quote: "Understanding AI governance at the leadership level was critical for our compliance-driven industry.",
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
          <section className="bg-background relative overflow-hidden">
            <div className="absolute inset-0 bg-dots opacity-20" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-neon-cyan/5 rounded-full blur-[150px]" />

            <div className="section-container relative z-10 py-16 md:py-24">
              {/* Breadcrumb */}
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
                <Link to="/training" className="hover:text-foreground transition-colors">Training</Link>
                <span>/</span>
                <span className="text-foreground">Leadership & Executive AI</span>
              </div>

              {/* Hero */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-3xl mb-16"
              >
                <div className="w-16 h-16 rounded-xl bg-neon-cyan/10 flex items-center justify-center mb-6">
                  <Users className="w-8 h-8 text-neon-cyan" strokeWidth={1.5} />
                </div>
                <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                  Leadership & Executive <span className="text-gradient">AI</span>
                </h1>
                <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
                  Executive-level programs enabling leaders to understand, govern, and scale AI responsibly across the enterprise.
                </p>
              </motion.div>

              {/* Focus Areas */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-24"
              >
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-8">
                  Designed For
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {focusAreas.map((area, index) => (
                    <div key={area.title} className="glass-card rounded-xl p-8 hover:border-neon-cyan/40 transition-all duration-300">
                      <div className="w-10 h-10 rounded-lg bg-neon-cyan/10 flex items-center justify-center mb-4">
                        <span className="font-heading font-bold text-neon-cyan text-sm">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 className="font-heading font-semibold text-foreground text-lg mb-2">{area.title}</h3>
                      <p className="text-muted-foreground text-sm">{area.description}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Program Modules */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-24"
              >
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
                  Program Modules
                </h2>
                <p className="text-muted-foreground mb-10 max-w-2xl">
                  Comprehensive executive modules covering strategy, governance, and organizational transformation.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {programModules.map((module, index) => (
                    <motion.div
                      key={module.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                    >
                      <div className="glass-card rounded-xl p-6 h-full hover:border-neon-cyan/40 transition-all duration-300">
                        <div className="w-10 h-10 rounded-lg bg-neon-cyan/10 flex items-center justify-center mb-4">
                          <span className="font-heading font-bold text-neon-cyan text-sm">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <h4 className="font-heading font-semibold text-foreground mb-2">{module.title}</h4>
                        <p className="text-muted-foreground text-xs leading-relaxed">{module.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Testimonials */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
                  Trusted by Enterprise Leaders
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                  {testimonials.map((testimonial) => (
                    <div key={testimonial.role} className="glass-card rounded-xl p-6">
                      <div className="flex items-center gap-2 mb-4">
                        <CheckCircle2 size={16} className="text-neon-cyan" />
                        <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Verified Executive</span>
                      </div>
                      <p className="text-foreground/90 text-sm leading-relaxed mb-6 italic">"{testimonial.quote}"</p>
                      <div className="pt-4 border-t border-border/50">
                        <p className="font-heading font-semibold text-foreground text-sm">{testimonial.role}</p>
                        <p className="text-muted-foreground text-xs">{testimonial.company}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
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
