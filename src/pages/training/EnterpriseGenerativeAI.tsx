import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { CourseRegistrationModal } from "@/components/CourseRegistrationModal";
import { PaymentModal } from "@/components/PaymentModal";
import {
  Brain,
  Code2,
  Database,
  Server,
  Users,
  Layers,
  Rocket,
  ChevronDown,
  CheckCircle2,
  Cpu,
  Workflow,
  Shield,
  Cloud,
  BookOpen,
  Award,
  Clock,
  Target,
  Wrench,
  GraduationCap,
  Building2,
  UserCheck,
  LineChart,
  Zap,
  Bot,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const courseStats = [
  { icon: Clock, value: "80+", label: "Training Hours" },
  { icon: BookOpen, value: "10", label: "Modules" },
  { icon: Wrench, value: "2", label: "Capstone Projects" },
  { icon: Award, value: "Certificate", label: "On Completion" },
];

const audienceList = [
  { icon: Code2, title: "Software Engineers & Backend Developers" },
  { icon: Database, title: "Data Engineers & Analytics Engineers" },
  { icon: Brain, title: "AI / ML Engineers" },
  { icon: Server, title: "DevOps & SRE Professionals" },
  { icon: Cloud, title: "Platform & Cloud Architects" },
  { icon: LineChart, title: "Product Managers (AI-focused)" },
  { icon: Rocket, title: "Startup Founders & Tech Leaders" },
];

const outcomes = [
  {
    icon: Database,
    title: "Production-ready Enterprise RAG system",
    description: "Build scalable retrieval-augmented generation pipelines",
  },
  {
    icon: Workflow,
    title: "Multi-agent AI workflows",
    description: "Implement routing and orchestration for complex AI systems",
  },
  {
    icon: Shield,
    title: "Secure LLM applications",
    description: "Apply guardrails and safety measures for enterprise use",
  },
  {
    icon: Zap,
    title: "Cost-optimized AI pipelines",
    description: "Hybrid cloud/local models for efficiency",
  },
  {
    icon: Target,
    title: "Deployed AI systems",
    description: "Complete monitoring and observability setup",
  },
];

const curriculumModules = [
  {
    id: 1,
    title: "LLM Foundations",
    description:
      "Understanding transformers, tokenization, embeddings, and APIs.",
    handsOn: "Build basic LLM-powered tools and analyze decoding behavior.",
    topics: [
      "Transformers architecture",
      "Tokenization strategies",
      "Embeddings & vectors",
      "API integration patterns",
    ],
  },
  {
    id: 2,
    title: "Prompt Engineering & Evaluation",
    description:
      "Design robust system prompts, apply reasoning patterns, and evaluate outputs.",
    handsOn: "Build domain-specific assistants and run structured evaluations.",
    topics: [
      "System prompt design",
      "Chain-of-thought reasoning",
      "Output evaluation metrics",
      "Prompt optimization",
    ],
  },
  {
    id: 3,
    title: "Context, Chunking & Memory",
    description:
      "Handle long-context inputs, chunk data efficiently, and design prompt templates.",
    handsOn: "Optimize summarization and internal knowledge bots.",
    topics: [
      "Context window management",
      "Chunking strategies",
      "Memory architectures",
      "Template design",
    ],
  },
  {
    id: 4,
    title: "RAG Foundations",
    description: "Design retrieval pipelines and integrate vector databases.",
    handsOn: "Build an internal knowledgebase using RAG.",
    topics: [
      "Retrieval pipeline design",
      "Vector database integration",
      "Embedding selection",
      "Query optimization",
    ],
  },
  {
    id: 5,
    title: "RAG Optimization & Safety",
    description:
      "Improve accuracy using hybrid search, re-ranking, guardrails, and monitoring.",
    handsOn: "Build enterprise-grade RAG with cost and reliability tuning.",
    topics: [
      "Hybrid search strategies",
      "Re-ranking algorithms",
      "Guardrails implementation",
      "Cost optimization",
    ],
  },
  {
    id: 6,
    title: "AI Agents",
    description: "Design agents with tools, memory, and planning logic.",
    handsOn: "Build research and automation agents.",
    topics: [
      "Agent architecture",
      "Tool integration",
      "Memory systems",
      "Planning algorithms",
    ],
  },
  {
    id: 7,
    title: "Multi-Agent Systems",
    description:
      "Coordinate multiple agents using routing and orchestration frameworks.",
    handsOn: "Implement workflow automation using agent graphs.",
    topics: [
      "Agent coordination",
      "Routing patterns",
      "Orchestration frameworks",
      "Workflow automation",
    ],
  },
  {
    id: 8,
    title: "Capstone Project 1",
    description:
      "Enterprise RAG Assistant - Document ingestion, HR/Policy knowledgebase, RAG orchestration.",
    handsOn: "Full end-to-end implementation with optimization.",
    isCapstone: true,
    topics: [
      "Document ingestion pipeline",
      "HR/Policy knowledgebase",
      "RAG orchestration",
      "Performance optimization",
    ],
  },
  {
    id: 9,
    title: "Capstone Project 2",
    description:
      "Multi-Agent Workflow Automation - CRM integration, lead qualification, agent routing.",
    handsOn: "Complete multi-agent system with memory and escalation.",
    isCapstone: true,
    topics: [
      "CRM integration",
      "Lead qualification automation",
      "Agent routing logic",
      "Escalation handling",
    ],
  },
  {
    id: 10,
    title: "Deployment & Production",
    description:
      "Deploy AI systems securely with monitoring, cost control, and observability.",
    handsOn: "Production deployment with full observability stack.",
    topics: [
      "Secure deployment",
      "Monitoring setup",
      "Cost control strategies",
      "Observability tools",
    ],
  },
];

const deliveryFeatures = [
  { icon: Users, title: "Instructor-led sessions" },
  { icon: Code2, title: "Hands-on labs & code walkthroughs" },
  { icon: Building2, title: "Real-world case discussions" },
  { icon: CheckCircle2, title: "Assignments & evaluations" },
  { icon: Wrench, title: "Enterprise-grade tooling & frameworks" },
];

const technologies = [
  {
    category: "LLM Providers",
    items: ["OpenAI", "Anthropic", "Open-source LLMs"],
  },
  { category: "Vector Databases", items: ["Chroma", "Pinecone", "Qdrant"] },
  {
    category: "Frameworks",
    items: ["RAG frameworks", "Agent orchestration tools"],
  },
  {
    category: "Infrastructure",
    items: ["Cloud & deployment tooling", "Monitoring & observability stacks"],
  },
];

const EnterpriseGenerativeAI = () => {
  const [expandedModule, setExpandedModule] = useState<number | null>(null);
  const [isRegistrationModalOpen, setIsRegistrationModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [currentRegistrationId, setCurrentRegistrationId] = useState<string | null>(null);

  const handlePaymentOpen = (registrationId: string) => {
    setCurrentRegistrationId(registrationId);
    setIsPaymentModalOpen(true);
  };

  return (
    <>
      <Helmet>
        <title>Enterprise Generative AI Engineering | ByteHubble</title>
        <meta
          name="description"
          content="From LLM foundations to production-grade RAG, Agents, and enterprise AI systems. Hands-on training for engineers and architects."
        />
        <meta
          name="keywords"
          content="Enterprise AI, Generative AI, LLM Training, RAG, AI Agents, Multi-Agent Systems, Production AI"
        />
        <link
          rel="canonical"
          href="https://bytehubble.ai/training/corporate/enterprise-generative-ai"
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-20">
          {/* Hero Section */}
          <section className="relative overflow-hidden py-20 md:py-32">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
            <motion.div
              animate={{ opacity: [0.3, 0.5, 0.3], scale: [1, 1.1, 1] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute top-20 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px]"
            />
            <motion.div
              animate={{ opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 8, repeat: Infinity, delay: 2 }}
              className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[120px]"
            />
            <div className="absolute inset-0 bg-grid opacity-10" />

            <div className="section-container relative z-10">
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
                <Link
                  to="/training/corporate"
                  className="hover:text-foreground transition-colors">
                  Corporate
                </Link>
                <span>/</span>
                <span className="text-foreground">
                  Enterprise Generative AI
                </span>
              </motion.div>

              <div className="max-w-4xl">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", duration: 0.6 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6">
                  <Brain className="w-4 h-4" />
                  Flagship Program
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                  Enterprise{" "}
                  <span className="text-gradient">Generative AI</span>{" "}
                  Engineering
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="text-xl md:text-2xl text-muted-foreground font-medium mb-6">
                  From LLM foundations to production-grade RAG, Agents, and
                  enterprise AI systems
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-3xl">
                  A hands-on, production-focused program designed to help
                  engineers, architects, and product teams build scalable,
                  secure, and reliable AI systems using LLMs, RAG architectures,
                  and multi-agent workflows. This program goes beyond theory and
                  focuses on real-world enterprise AI implementation.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="flex flex-wrap gap-4 mb-12">
                  <Button size="xl" variant="hero" asChild>
                    <a href="#curriculum">
                      <BookOpen className="w-5 h-5 mr-2" />
                      View Curriculum
                    </a>
                  </Button>
                  <Button
                    size="xl"
                    variant="glow"
                    onClick={() => setIsRegistrationModalOpen(true)}
                  >
                    <Rocket className="w-5 h-5 mr-2" />
                    Register Now
                  </Button>
                </motion.div>

                {/* Quick Stats */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {courseStats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="glass-card rounded-xl p-4 border border-border/50 text-center">
                      <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                      <p className="font-heading text-2xl font-bold text-foreground">
                        {stat.value}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {stat.label}
                      </p>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>
          </section>

          {/* Audience Section */}
          <section className="bg-card relative overflow-hidden py-20">
            <div className="absolute inset-0 bg-grid opacity-10" />

            <div className="section-container relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12">
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Who This Program Is <span className="text-gradient">For</span>
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  Designed for professionals working on real systems, not
                  beginners or academic-only programs.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
                {audienceList.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ y: -4, scale: 1.02 }}
                    className="glass-card rounded-xl p-4 border border-border/50 hover:border-primary/40 transition-all group">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <p className="text-sm font-medium text-foreground">
                        {item.title}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="flex items-center justify-center gap-2 mt-8 text-muted-foreground text-sm"></motion.div>
            </div>
          </section>

          {/* Outcomes Section */}
          <section className="bg-background relative overflow-hidden py-20">
            <motion.div
              animate={{ opacity: [0.05, 0.1, 0.05] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[150px]"
            />

            <div className="section-container relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent text-sm font-medium mb-4">
                  <Target className="w-4 h-4" />
                  Learning Outcomes
                </div>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                  What You Will <span className="text-gradient">Build</span>
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl">
                  Outcomes aligned with enterprise AI adoption, not demos.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {outcomes.map((outcome, index) => (
                  <motion.div
                    key={outcome.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -6 }}
                    className="glass-card rounded-2xl p-6 border border-border/50 hover:border-primary/40 transition-all group">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <outcome.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-heading font-bold text-foreground text-lg mb-2">
                      {outcome.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {outcome.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Curriculum Section */}
          <section
            id="curriculum"
            className="bg-card relative overflow-hidden py-20 scroll-mt-24">
            <div className="absolute inset-0 bg-grid opacity-10" />

            <div className="section-container relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-4">
                  <BookOpen className="w-4 h-4" />
                  Comprehensive Curriculum
                </div>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Detailed <span className="text-gradient">Curriculum</span>
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  Capstone-driven learning, not slide-based learning.
                </p>
              </motion.div>

              <div className="max-w-4xl mx-auto space-y-4">
                {curriculumModules.map((module, index) => (
                  <motion.div
                    key={module.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}>
                    <motion.div
                      className={`glass-card rounded-xl border overflow-hidden transition-all ${
                        module.isCapstone
                          ? "border-accent/40 bg-accent/5"
                          : "border-border/50 hover:border-primary/40"
                      }`}>
                      {/* Module Header */}
                      <button
                        onClick={() =>
                          setExpandedModule(
                            expandedModule === module.id ? null : module.id
                          )
                        }
                        className="w-full p-6 flex items-center justify-between text-left group">
                        <div className="flex items-center gap-4">
                          <div
                            className={`w-12 h-12 rounded-xl flex items-center justify-center font-heading font-bold text-lg ${
                              module.isCapstone
                                ? "bg-accent/20 text-accent"
                                : "bg-primary/10 text-primary"
                            }`}>
                            {module.isCapstone ? (
                              <Rocket className="w-6 h-6" />
                            ) : (
                              module.id
                            )}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-heading font-bold text-foreground text-lg">
                                {module.isCapstone
                                  ? `🧩 ${module.title}`
                                  : `Module ${module.id}: ${module.title}`}
                              </h3>
                            </div>
                            <p className="text-muted-foreground text-sm mt-1">
                              {module.description}
                            </p>
                          </div>
                        </div>
                        <motion.div
                          animate={{
                            rotate: expandedModule === module.id ? 180 : 0,
                          }}
                          transition={{ duration: 0.2 }}>
                          <ChevronDown className="w-5 h-5 text-muted-foreground" />
                        </motion.div>
                      </button>

                      {/* Expanded Content */}
                      <AnimatePresence>
                        {expandedModule === module.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden">
                            <div className="px-6 pb-6 pt-2 border-t border-border/30">
                              <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                  <h4 className="text-sm font-medium text-primary mb-3 flex items-center gap-2">
                                    <Code2 className="w-4 h-4" />
                                    Hands-On
                                  </h4>
                                  <p className="text-muted-foreground text-sm">
                                    {module.handsOn}
                                  </p>
                                </div>
                                <div>
                                  <h4 className="text-sm font-medium text-primary mb-3 flex items-center gap-2">
                                    <Layers className="w-4 h-4" />
                                    Topics Covered
                                  </h4>
                                  <ul className="space-y-2">
                                    {module.topics.map((topic) => (
                                      <li
                                        key={topic}
                                        className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <CheckCircle2 className="w-4 h-4 text-primary/60" />
                                        {topic}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Delivery Model */}
          <section className="bg-background relative overflow-hidden py-20">
            <div className="section-container relative z-10">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-4">
                    <GraduationCap className="w-4 h-4" />
                    Delivery Model
                  </div>
                  <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                    How We <span className="text-gradient">Deliver</span>
                  </h2>
                  <p className="text-muted-foreground text-lg mb-8">
                    Designed to simulate real engineering environments, not
                    classrooms.
                  </p>

                  <div className="space-y-4">
                    {deliveryFeatures.map((feature, index) => (
                      <motion.div
                        key={feature.title}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <feature.icon className="w-5 h-5 text-primary" />
                        </div>
                        <span className="text-foreground font-medium">
                          {feature.title}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Technologies Grid */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}>
                  <div className="glass-card rounded-2xl p-8 border border-border/50">
                    <div className="flex items-center gap-3 mb-6">
                      <Cpu className="w-6 h-6 text-primary" />
                      <h3 className="font-heading font-bold text-xl text-foreground">
                        Tools & Technologies
                      </h3>
                    </div>
                    <p className="text-muted-foreground text-sm mb-6">
                      Selected based on enterprise relevance, not trends.
                    </p>
                    <div className="space-y-6">
                      {technologies.map((tech) => (
                        <div key={tech.category}>
                          <h4 className="text-sm font-medium text-primary mb-2">
                            {tech.category}
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {tech.items.map((item) => (
                              <span
                                key={item}
                                className="px-3 py-1 rounded-full bg-secondary/50 text-secondary-foreground text-sm">
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Capstone Highlight */}
          <section className="bg-card relative overflow-hidden py-20">
            <div className="absolute inset-0 bg-grid opacity-10" />

            <div className="section-container relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent text-sm font-medium mb-4">
                  <Rocket className="w-4 h-4" />
                  Real Enterprise Projects
                </div>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Capstone <span className="text-gradient">Projects</span>
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  These projects reflect real enterprise AI use cases.
                </p>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {/* Capstone 1 */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -6 }}
                  className="glass-card rounded-2xl p-8 border border-accent/30 bg-gradient-to-br from-accent/5 to-transparent">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                      <Bot className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <span className="text-xs text-accent font-medium">
                        Capstone 1
                      </span>
                      <h3 className="font-heading font-bold text-foreground text-xl">
                        Enterprise RAG Assistant
                      </h3>
                    </div>
                  </div>
                  <ul className="space-y-3">
                    {[
                      "Document ingestion pipeline",
                      "HR / Policy knowledgebase",
                      "RAG orchestration & optimization",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-accent/60" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* Capstone 2 */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  whileHover={{ y: -6 }}
                  className="glass-card rounded-2xl p-8 border border-primary/30 bg-gradient-to-br from-primary/5 to-transparent">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                      <Workflow className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <span className="text-xs text-primary font-medium">
                        Capstone 2
                      </span>
                      <h3 className="font-heading font-bold text-foreground text-xl">
                        Multi-Agent Workflow
                      </h3>
                    </div>
                  </div>
                  <ul className="space-y-3">
                    {[
                      "CRM integration",
                      "Lead qualification automation",
                      "Agent routing, memory & escalation",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-primary/60" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Registration CTA */}
          <section
            id="register"
            className="bg-background relative overflow-hidden py-20 scroll-mt-24">
            <motion.div
              animate={{ opacity: [0.1, 0.2, 0.1] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10"
            />

            <div className="section-container relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass-card rounded-3xl p-8 md:p-12 border border-primary/30 text-center max-w-3xl mx-auto">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-6">
                  <Award className="w-8 h-8 text-primary-foreground" />
                </div>

                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Ready to <span className="text-gradient">Get Started?</span>
                </h2>

                <p className="text-muted-foreground text-lg mb-4">
                  Certificate of Completion issued by ByteHubble Pvt. Ltd. for
                  professionals completing all modules and capstone projects.
                </p>

                <div className="flex flex-wrap justify-center gap-4 mb-8">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4 text-primary" />
                    80+ Hours
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <BookOpen className="w-4 h-4 text-primary" />
                    10 Modules
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Rocket className="w-4 h-4 text-primary" />2 Capstones
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Button
                    size="xl"
                    variant="hero"
                    onClick={() => setIsRegistrationModalOpen(true)}
                  >
                    <UserCheck className="w-5 h-5 mr-2" />
                    Enroll Now
                  </Button>
                  <Button size="xl" variant="outline" asChild>
                    <Link to="/training/corporate">View All Programs</Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </section>
        </main>
        <Footer />
      </div>

      {/* Registration Modal */}
      <CourseRegistrationModal
        open={isRegistrationModalOpen}
        onOpenChange={setIsRegistrationModalOpen}
        onPaymentOpen={handlePaymentOpen}
        courseName="Enterprise Generative AI Engineering"
      />

      {/* Payment Modal */}
      <PaymentModal
        open={isPaymentModalOpen}
        onOpenChange={setIsPaymentModalOpen}
        registrationId={currentRegistrationId || ""}
        courseName="Enterprise Generative AI"
        price={40000}
      />
    </>
  );
};

export default EnterpriseGenerativeAI;
