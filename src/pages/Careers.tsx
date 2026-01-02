import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  Briefcase,
  GraduationCap,
  Users,
  ArrowRight,
  Building2,
  Shield,
  BookOpen,
  Target,
  Layers,
  Cpu,
  TrendingUp,
  Heart,
  Award,
  Clock,
  DollarSign,
  Zap,
  Globe,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const careerPillars = [
  {
    icon: GraduationCap,
    title: "Internship Programs",
    description:
      "Structured internship programs designed to provide hands-on exposure to enterprise-grade AI, data, and cloud infrastructure projects.",
    keyFocus: [
      "Real production systems",
      "Guided technical mentorship",
      "Practical problem-solving",
    ],
    valueLine: "Learn by building systems that matter.",
    cta: "Explore Internship Programs",
  },
  {
    icon: Briefcase,
    title: "Early Career Roles",
    description:
      "Opportunities for early-career professionals to grow within high-impact AI, data, and cloud engineering teams.",
    keyFocus: [
      "Strong technical foundations",
      "Ownership and responsibility",
      "Long-term growth paths",
    ],
    valueLine: "Grow into a trusted engineer, architect, or product leader.",
    cta: "View Open Roles",
  },
  {
    icon: Users,
    title: "Mentorship Culture",
    description:
      "A mentorship-driven culture led by senior engineers and architects with deep enterprise and startup experience.",
    keyFocus: [
      "Continuous learning",
      "Architectural thinking",
      "Career guidance",
    ],
    valueLine:
      "Learn directly from leaders who have built and scaled real systems.",
    cta: null,
  },
];

const whyByteHubble = [
  {
    icon: Cpu,
    title: "Enterprise AI & Cloud Platforms",
    description:
      "Work on enterprise AI, data, and cloud platforms used by leading organizations.",
  },
  {
    icon: Shield,
    title: "Regulated & High-Scale Environments",
    description:
      "Exposure to regulated and high-scale environments across industries.",
  },
  {
    icon: BookOpen,
    title: "Learn from Practitioners",
    description:
      "Learn from senior practitioners, not trainers — real builders with real experience.",
  },
  {
    icon: Target,
    title: "Long-Term Skill Depth",
    description:
      "Focus on long-term skill depth, not short-term hype or superficial learning.",
  },
  {
    icon: Award,
    title: "Career Advancement",
    description:
      "Clear paths for growth with mentorship and leadership opportunities.",
  },
  {
    icon: Zap,
    title: "Innovation Focus",
    description:
      "Work on cutting-edge technologies that shape the future of enterprise AI.",
  },
];

const openPositions = [
  {
    title: "Senior Software Engineer",
    type: "Full-time",
    location: "Remote / Hybrid",
    description:
      "Lead development of enterprise AI platforms and cloud infrastructure solutions.",
    requirements: [
      "5+ years of software engineering experience",
      "Strong background in Python, JavaScript, or Go",
      "Experience with cloud platforms (AWS, Azure, GCP)",
      "Knowledge of AI/ML frameworks preferred",
    ],
  },
  {
    title: "Data Scientist",
    type: "Full-time",
    location: "Remote / Hybrid",
    description:
      "Build and deploy machine learning models for enterprise applications.",
    requirements: [
      "3+ years in data science or ML engineering",
      "Proficiency in Python, R, and SQL",
      "Experience with TensorFlow, PyTorch, or scikit-learn",
      "Strong statistical analysis skills",
    ],
  },
  {
    title: "Cloud Architect",
    type: "Full-time",
    location: "Remote / Hybrid",
    description:
      "Design and implement scalable cloud infrastructure for AI workloads.",
    requirements: [
      "7+ years in cloud architecture",
      "Expertise in AWS/Azure/GCP",
      "Experience with Kubernetes and containerization",
      "Security and compliance knowledge",
    ],
  },
  {
    title: "AI Research Engineer",
    type: "Full-time",
    location: "Remote / Hybrid",
    description:
      "Research and develop novel AI algorithms for enterprise solutions.",
    requirements: [
      "PhD in AI/ML or related field preferred",
      "Strong publication record",
      "Experience with deep learning frameworks",
      "Research experience in NLP, CV, or reinforcement learning",
    ],
  },
];

const employeeBenefits = [
  {
    icon: Heart,
    title: "Health & Wellness",
    description:
      "Comprehensive health insurance, mental health support, and wellness programs.",
  },
  {
    icon: DollarSign,
    title: "Competitive Compensation",
    description:
      "Market-leading salaries, equity packages, and performance bonuses.",
  },
  {
    icon: BookOpen,
    title: "Learning & Development",
    description:
      "Annual learning budget, conference attendance, and professional development.",
  },
  {
    icon: Clock,
    title: "Work-Life Balance",
    description:
      "Flexible hours, remote work options, and generous PTO policy.",
  },
  {
    icon: Globe,
    title: "Global Opportunities",
    description:
      "International projects, travel opportunities, and diverse team collaboration.",
  },
  {
    icon: Award,
    title: "Recognition & Growth",
    description:
      "Regular performance reviews, career advancement paths, and achievement awards.",
  },
];

const companyCulture = [
  {
    title: "Innovation First",
    description:
      "We encourage bold ideas and provide the resources to turn them into reality.",
    values: [
      "Creative problem-solving",
      "Technical excellence",
      "Continuous improvement",
    ],
  },
  {
    title: "Collaboration",
    description:
      "Cross-functional teams work together to deliver exceptional results.",
    values: ["Open communication", "Team empowerment", "Knowledge sharing"],
  },
  {
    title: "Impact Driven",
    description:
      "Every project contributes to meaningful change in enterprise technology.",
    values: ["Purposeful work", "Measurable outcomes", "Industry leadership"],
  },
  {
    title: "Inclusive Environment",
    description:
      "Diverse perspectives drive better solutions and foster innovation.",
    values: ["Diversity & inclusion", "Respect & empathy", "Equal opportunity"],
  },
];

const Careers = () => {
  return (
    <>
      <Helmet>
        <title>Careers at ByteHubble | Build Real-World AI Systems</title>
        <meta
          name="description"
          content="Join ByteHubble to build real-world AI, data, and cloud systems. Internship programs, early career roles, and mentorship-driven growth for ambitious professionals."
        />
        <meta
          name="keywords"
          content="AI Careers, Cloud Engineering Jobs, Data Engineering Careers, Tech Internships, Enterprise AI Jobs"
        />

        <meta property="og:title" content="Careers at ByteHubble" />
        <meta
          property="og:description"
          content="Build real-world AI, data, and cloud systems — guided by experienced industry leaders."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://bytehubble.ai/careers" />

        <link rel="canonical" href="https://bytehubble.ai/careers" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-20">
          <section className="bg-background relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-dots opacity-20" />
            <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[150px]" />

            <div className="section-container relative z-10 py-16 md:py-24">
              {/* Hero Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="max-w-3xl mb-20">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Layers
                      className="w-6 h-6 text-primary"
                      strokeWidth={1.5}
                    />
                  </div>
                  <span className="text-sm text-muted-foreground font-medium uppercase tracking-wider">
                    Join Our Team
                  </span>
                </div>
                <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                  Careers at <span className="text-gradient">ByteHubble</span>
                </h1>
                <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
                  Build real-world AI, data, and cloud systems — guided by
                  experienced industry leaders.
                </p>
              </motion.div>

              {/* Career Pillars */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-24">
                {careerPillars.map((pillar, index) => (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}>
                    <div className="glass-card rounded-2xl p-8 h-full hover:border-primary/40 transition-all duration-300 flex flex-col">
                      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                        <pillar.icon
                          className="w-7 h-7 text-primary"
                          strokeWidth={1.5}
                        />
                      </div>

                      <h3 className="font-heading text-xl md:text-2xl font-bold text-foreground mb-4">
                        {pillar.title}
                      </h3>

                      <p className="text-muted-foreground leading-relaxed mb-6 text-sm flex-grow">
                        {pillar.description}
                      </p>

                      <div className="mb-6">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3 font-medium">
                          Key Focus
                        </p>
                        <ul className="space-y-2">
                          {pillar.keyFocus.map((focus) => (
                            <li
                              key={focus}
                              className="flex items-center gap-2 text-sm text-foreground/80">
                              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                              {focus}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-border/50">
                        <p className="text-sm text-primary font-medium italic mb-4">
                          "{pillar.valueLine}"
                        </p>
                        {pillar.cta && (
                          <Button
                            variant="hero"
                            size="sm"
                            className="group w-full">
                            {pillar.cta}
                            <ArrowRight
                              size={14}
                              className="group-hover:translate-x-1 transition-transform"
                            />
                          </Button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Why ByteHubble */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-24">
                <div className="text-center mb-12">
                  <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
                    Why Build Your Career at ByteHubble
                  </h2>
                  <p className="text-muted-foreground max-w-2xl mx-auto">
                    Join a team focused on building meaningful systems with
                    lasting impact.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {whyByteHubble.map((item, index) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}>
                      <div className="glass-card rounded-xl p-6 h-full hover:border-primary/40 transition-all duration-300">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                          <item.icon
                            className="w-5 h-5 text-primary"
                            strokeWidth={1.5}
                          />
                        </div>
                        <h4 className="font-heading font-semibold text-foreground mb-2 text-sm">
                          {item.title}
                        </h4>
                        <p className="text-muted-foreground text-xs leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Open Positions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-24">
                <div className="text-center mb-12">
                  <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
                    Open Positions
                  </h2>
                  <p className="text-muted-foreground max-w-2xl mx-auto">
                    Join our team of innovators building the future of
                    enterprise AI.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {openPositions.map((position, index) => (
                    <motion.div
                      key={position.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}>
                      <div className="glass-card rounded-2xl p-8 h-full hover:border-primary/40 transition-all duration-300">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="font-heading text-xl font-bold text-foreground mb-2">
                              {position.title}
                            </h3>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Briefcase size={14} />
                                {position.type}
                              </span>
                              <span className="flex items-center gap-1">
                                <Globe size={14} />
                                {position.location}
                              </span>
                            </div>
                          </div>
                        </div>

                        <p className="text-muted-foreground mb-6 leading-relaxed">
                          {position.description}
                        </p>

                        <div className="mb-6">
                          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3 font-medium">
                            Requirements
                          </p>
                          <ul className="space-y-2">
                            {position.requirements.map((req) => (
                              <li
                                key={req}
                                className="flex items-start gap-2 text-sm text-foreground/80">
                                <CheckCircle
                                  size={14}
                                  className="text-primary mt-0.5 flex-shrink-0"
                                />
                                {req}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <Button
                          variant="hero"
                          size="sm"
                          className="w-full group">
                          Apply Now
                          <ArrowRight
                            size={14}
                            className="group-hover:translate-x-1 transition-transform"
                          />
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Employee Benefits */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-24">
                <div className="text-center mb-12">
                  <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
                    Employee Benefits
                  </h2>
                  <p className="text-muted-foreground max-w-2xl mx-auto">
                    We invest in our team's well-being and professional growth.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {employeeBenefits.map((benefit, index) => (
                    <motion.div
                      key={benefit.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}>
                      <div className="glass-card rounded-xl p-6 h-full hover:border-primary/40 transition-all duration-300">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                          <benefit.icon
                            className="w-6 h-6 text-primary"
                            strokeWidth={1.5}
                          />
                        </div>
                        <h4 className="font-heading font-semibold text-foreground mb-2">
                          {benefit.title}
                        </h4>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {benefit.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Company Culture */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-24">
                <div className="text-center mb-12">
                  <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
                    Our Culture
                  </h2>
                  <p className="text-muted-foreground max-w-2xl mx-auto">
                    The values that drive our work and shape our community.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {companyCulture.map((culture, index) => (
                    <motion.div
                      key={culture.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}>
                      <div className="glass-card rounded-2xl p-8 h-full hover:border-primary/40 transition-all duration-300">
                        <h3 className="font-heading text-xl font-bold text-foreground mb-4">
                          {culture.title}
                        </h3>
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                          {culture.description}
                        </p>
                        <div>
                          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3 font-medium">
                            Core Values
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {culture.values.map((value) => (
                              <span
                                key={value}
                                className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium">
                                {value}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Closing CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center">
                <div className="glass-card rounded-2xl p-12 md:p-16 max-w-3xl mx-auto">
                  <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6 mx-auto">
                    <TrendingUp
                      className="w-8 h-8 text-primary"
                      strokeWidth={1.5}
                    />
                  </div>
                  <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
                    Build the Future with ByteHubble
                  </h2>
                  <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                    Join a team of practitioners building enterprise-grade AI,
                    data, and cloud systems.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button variant="glow" size="lg" asChild>
                      <a href="mailto:careers@bytehubble.ai">
                        Apply Now
                        <ArrowRight size={16} />
                      </a>
                    </Button>
                    <Button variant="outline" size="lg" asChild>
                      <a href="mailto:support@bytehubble.ai">Contact Us</a>
                    </Button>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Careers;
