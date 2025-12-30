import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { 
  Building2, 
  GraduationCap, 
  Users, 
  Cloud, 
  Database, 
  Settings, 
  Layers, 
  Sparkles, 
  Lightbulb,
  Briefcase,
  ArrowRight,
  CheckCircle2,
  FileText,
  UserPlus,
  CreditCard,
  Mail
} from "lucide-react";
import { Button } from "@/components/ui/button";

const trainingPillars = [
  {
    id: "corporate",
    icon: Building2,
    title: "Corporate AI Training",
    shortTitle: "Corporate Training",
    description: "Customized, role-based AI and cloud training programs aligned with enterprise systems, security requirements, and business outcomes.",
    focusAreas: ["Engineering teams", "Platform teams", "Product & data teams"],
    cta: "Explore Corporate Programs",
  },
  {
    id: "institutional",
    icon: GraduationCap,
    title: "Institutional Programs",
    shortTitle: "Institutional Programs",
    description: "Industry-aligned AI and cloud programs designed for universities, institutions, and large-scale academic ecosystems.",
    focusAreas: ["Curriculum enablement", "Faculty upskilling", "Industry-ready programs"],
    cta: "View Institutional Offerings",
  },
  {
    id: "executive",
    icon: Users,
    title: "Leadership & Executive AI",
    shortTitle: "Leadership & Executive AI",
    description: "Executive-level programs enabling leaders to understand, govern, and scale AI responsibly across the enterprise.",
    focusAreas: ["CXOs", "Directors", "Senior leadership"],
    cta: "Executive AI Programs",
  },
];

const courseCategories = [
  {
    icon: Cloud,
    name: "Cloud",
    outcome: "Build and manage scalable cloud infrastructure across major platforms.",
    status: "Live",
  },
  {
    icon: Database,
    name: "Databases",
    outcome: "Design high-performance database systems for enterprise workloads.",
    status: "Live",
  },
  {
    icon: Settings,
    name: "SRE / DevOps",
    outcome: "Implement reliability engineering practices at enterprise scale.",
    status: "Live",
  },
  {
    icon: Layers,
    name: "Full Stack AI",
    outcome: "Develop end-to-end AI applications with production-ready architecture.",
    status: "Live",
  },
  {
    icon: Sparkles,
    name: "Generative AI",
    outcome: "Build and deploy generative AI systems with governance and security.",
    status: "Live",
  },
  {
    icon: Lightbulb,
    name: "GenAI for Entrepreneurs",
    outcome: "Leverage AI to accelerate product development and market entry.",
    status: "Live",
  },
  {
    icon: Briefcase,
    name: "AI Product Manager",
    outcome: "Lead AI product strategy, roadmaps, and cross-functional execution.",
    status: "Coming Soon",
  },
];

const enrollmentFlow = [
  {
    step: "01",
    title: "Select Course",
    description: "Choose the program aligned with your role or business need.",
  },
  {
    step: "02",
    title: "Know More",
    description: "View course overview, outcomes, delivery model, and audience fit.",
  },
  {
    step: "03",
    title: "Register",
    description: "Provide minimal required information to enroll.",
  },
  {
    step: "04",
    title: "Payment",
    description: "Secure payment gateway with enterprise-ready options.",
  },
  {
    step: "05",
    title: "Confirmation",
    description: "Automated confirmation via email and WhatsApp with next steps.",
  },
];

const testimonials = [
  {
    role: "Cloud Engineer",
    company: "Enterprise Technology",
    quote: "Applied cloud architecture patterns immediately to optimize our multi-region deployment strategy.",
  },
  {
    role: "Site Reliability Engineer",
    company: "Financial Services",
    quote: "The SRE program transformed how our team approaches incident management and system reliability.",
  },
  {
    role: "Data Architect",
    company: "Healthcare Systems",
    quote: "Gained practical skills to design compliant data platforms that meet regulatory requirements.",
  },
];

export const Training = () => {
  const [activeSection, setActiveSection] = useState("corporate");

  useEffect(() => {
    const handleScroll = () => {
      const sections = trainingPillars.map(p => document.getElementById(p.id));
      const scrollPosition = window.scrollY + 200;

      sections.forEach((section, index) => {
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionBottom = sectionTop + section.offsetHeight;
          if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            setActiveSection(trainingPillars[index].id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 120;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="training" className="bg-background relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dots opacity-20" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[150px]" />

      {/* Sticky Sub-Navigation */}
      <div className="sticky top-20 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="section-container">
          <nav className="flex items-center gap-2 py-4 overflow-x-auto scrollbar-hide">
            {trainingPillars.map((pillar) => (
              <button
                key={pillar.id}
                onClick={() => scrollToSection(pillar.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  activeSection === pillar.id
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    : "bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                <pillar.icon size={16} />
                {pillar.shortTitle}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="section-container relative z-10 py-16 md:py-24">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Enterprise & Institutional{" "}
            <span className="text-gradient">AI Training</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
            Executive-ready programs designed to drive real-world AI, Cloud, and Data adoption.
          </p>
        </motion.div>

        {/* Training Pillars - Individual Sections */}
        <div className="space-y-16 mb-24">
          {trainingPillars.map((pillar, index) => (
            <motion.article
              key={pillar.id}
              id={pillar.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="scroll-mt-40"
            >
              <div className="glass-card rounded-2xl p-8 md:p-10 hover:border-primary/40 transition-all duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Left: Icon & Title */}
                  <div className="lg:col-span-1">
                    <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                      <pillar.icon className="w-8 h-8 text-primary" strokeWidth={1.5} />
                    </div>
                    <h3 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
                      {pillar.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {pillar.description}
                    </p>
                    <Button variant="hero" size="lg" className="group">
                      {pillar.cta}
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>

                  {/* Right: Focus Areas */}
                  <div className="lg:col-span-2">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-4 font-medium">
                      Focus Areas
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {pillar.focusAreas.map((area, areaIndex) => (
                        <div
                          key={area}
                          className="p-6 rounded-xl bg-secondary/30 border border-border/50 hover:border-primary/30 transition-all duration-300"
                        >
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                            <span className="font-heading font-bold text-primary text-sm">
                              {String(areaIndex + 1).padStart(2, "0")}
                            </span>
                          </div>
                          <p className="font-heading font-semibold text-foreground">
                            {area}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Course Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <h3 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
            Training Areas of Focus
          </h3>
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
                <div className="glass-card rounded-xl p-6 h-full hover:border-primary/40 transition-all duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-colors duration-300">
                      <category.icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
                    </div>
                    {category.status === "Coming Soon" && (
                      <span className="text-[10px] px-2 py-1 rounded-full bg-accent/10 text-accent border border-accent/20 font-medium">
                        Soon
                      </span>
                    )}
                  </div>
                  <h4 className="font-heading font-semibold text-foreground mb-2">
                    {category.name}
                  </h4>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    {category.outcome}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Enrollment Flow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <h3 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4 text-center">
            How Enrollment Works
          </h3>
          <p className="text-muted-foreground mb-12 text-center max-w-2xl mx-auto">
            A streamlined, enterprise-grade enrollment experience.
          </p>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-border to-transparent" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {enrollmentFlow.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="relative text-center"
                >
                  <div className="relative inline-flex items-center justify-center w-12 h-12 rounded-full bg-card border-2 border-primary/30 mb-4 mx-auto">
                    <span className="font-heading font-bold text-primary text-sm">
                      {step.step}
                    </span>
                  </div>
                  <h4 className="font-heading font-semibold text-foreground mb-2">
                    {step.title}
                  </h4>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Trust & Social Proof */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4 text-center">
            Trusted by Professionals Across Cloud, SRE, and Data Domains
          </h3>
          <p className="text-muted-foreground mb-12 text-center max-w-2xl mx-auto">
            Capability building that delivers measurable outcomes.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.role}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="glass-card rounded-xl p-6"
              >
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle2 size={16} className="text-primary" />
                  <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
                    Verified Professional
                  </span>
                </div>
                <p className="text-foreground/90 text-sm leading-relaxed mb-6 italic">
                  "{testimonial.quote}"
                </p>
                <div className="pt-4 border-t border-border/50">
                  <p className="font-heading font-semibold text-foreground text-sm">
                    {testimonial.role}
                  </p>
                  <p className="text-muted-foreground text-xs">
                    {testimonial.company}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
