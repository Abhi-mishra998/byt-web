import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { GraduationCap, Cloud, Database, Settings, Layers, Sparkles, Lightbulb, Briefcase, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const focusAreas = [
  {
    title: "Curriculum Enablement",
    description: "Industry-aligned curriculum design and integration with existing academic programs.",
  },
  {
    title: "Faculty Upskilling",
    description: "Train-the-trainer programs to build sustainable in-house AI and cloud expertise.",
  },
  {
    title: "Industry-Ready Programs",
    description: "Bridge the gap between academic learning and enterprise-grade skill requirements.",
  },
];

const courseCategories = [
  { icon: Cloud, name: "Cloud", outcome: "Build and manage scalable cloud infrastructure across major platforms." },
  { icon: Database, name: "Databases", outcome: "Design high-performance database systems for enterprise workloads." },
  { icon: Settings, name: "SRE / DevOps", outcome: "Implement reliability engineering practices at enterprise scale." },
  { icon: Layers, name: "Full Stack AI", outcome: "Develop end-to-end AI applications with production-ready architecture." },
  { icon: Sparkles, name: "Generative AI", outcome: "Build and deploy generative AI systems with governance and security." },
  { icon: Lightbulb, name: "GenAI for Entrepreneurs", outcome: "Leverage AI to accelerate product development and market entry." },
  { icon: Briefcase, name: "AI Product Manager", outcome: "Lead AI product strategy, roadmaps, and cross-functional execution.", status: "Coming Soon" },
];

const testimonials = [
  {
    role: "Department Head",
    company: "Engineering University",
    quote: "The curriculum enablement program helped us modernize our computer science program with industry-relevant AI coursework.",
  },
  {
    role: "Faculty Member",
    company: "Technical Institute",
    quote: "Faculty upskilling gave our team confidence to teach cloud and AI concepts with real-world context.",
  },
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
          <section className="bg-background relative overflow-hidden">
            <div className="absolute inset-0 bg-dots opacity-20" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[150px]" />

            <div className="section-container relative z-10 py-16 md:py-24">
              {/* Breadcrumb */}
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
                <Link to="/training" className="hover:text-foreground transition-colors">Training</Link>
                <span>/</span>
                <span className="text-foreground">Institutional Programs</span>
              </div>

              {/* Hero */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-3xl mb-16"
              >
                <div className="w-16 h-16 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                  <GraduationCap className="w-8 h-8 text-accent" strokeWidth={1.5} />
                </div>
                <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                  Institutional <span className="text-gradient">Programs</span>
                </h1>
                <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
                  Industry-aligned AI and cloud programs designed for universities, institutions, and large-scale academic ecosystems.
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
                  Focus Areas
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {focusAreas.map((area, index) => (
                    <div key={area.title} className="glass-card rounded-xl p-8 hover:border-accent/40 transition-all duration-300">
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                        <span className="font-heading font-bold text-accent text-sm">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 className="font-heading font-semibold text-foreground text-lg mb-2">{area.title}</h3>
                      <p className="text-muted-foreground text-sm">{area.description}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Course Categories */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-24"
              >
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
                  Training Areas
                </h2>
                <p className="text-muted-foreground mb-10 max-w-2xl">
                  Comprehensive programs spanning cloud infrastructure, AI systems, and enterprise operations.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {courseCategories.map((category, index) => (
                    <motion.div
                      key={category.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className="group"
                    >
                      <div className="glass-card rounded-xl p-6 h-full hover:border-accent/40 transition-all duration-300">
                        <div className="flex items-start justify-between mb-4">
                          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                            <category.icon className="w-5 h-5 text-accent" strokeWidth={1.5} />
                          </div>
                          {category.status === "Coming Soon" && (
                            <span className="text-[10px] px-2 py-1 rounded-full bg-accent/10 text-accent border border-accent/20 font-medium">
                              Soon
                            </span>
                          )}
                        </div>
                        <h4 className="font-heading font-semibold text-foreground mb-2">{category.name}</h4>
                        <p className="text-muted-foreground text-xs leading-relaxed">{category.outcome}</p>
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
                  Trusted by Academic Institutions
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                  {testimonials.map((testimonial) => (
                    <div key={testimonial.role} className="glass-card rounded-xl p-6">
                      <div className="flex items-center gap-2 mb-4">
                        <CheckCircle2 size={16} className="text-accent" />
                        <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Verified Professional</span>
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

export default InstitutionalPrograms;
