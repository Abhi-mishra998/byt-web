import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useState } from "react";
import {
  Briefcase,
  ArrowRight,
  MapPin,
  Clock,
  Building2,
  Code,
  Database,
  Cloud,
  Brain,
  Heart,
  Award,
  DollarSign,
  Globe,
  Sparkles,
  Rocket,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { JobApplicationModal } from "@/components/JobApplicationModal";

type JobCategory = "all" | "full-time" | "internship" | "fresher";

interface JobPosition {
  id: string;
  title: string;
  department: string;
  type: "Full-time" | "Internship" | "Fresher";
  location: string;
  experience: string;
  salary?: string;
  description: string;
  skills: string[];
  posted: string;
}

const jobPositions: JobPosition[] = [
  // Full-time Experienced Roles
  {
    id: "se-001",
    title: "Senior Software Engineer",
    department: "Engineering",
    type: "Full-time",
    location: "Remote / Bangalore",
    experience: "5+ years",
    salary: "₹25-40 LPA",
    description: "Lead development of enterprise AI platforms and cloud infrastructure solutions. Work with cutting-edge technologies to build scalable systems.",
    skills: ["Python", "TypeScript", "AWS/GCP", "Kubernetes", "AI/ML"],
    posted: "2 days ago",
  },
  {
    id: "ds-001",
    title: "Lead Data Scientist",
    department: "Data Science",
    type: "Full-time",
    location: "Remote / Mumbai",
    experience: "6+ years",
    salary: "₹30-45 LPA",
    description: "Lead ML initiatives, build predictive models, and drive data-driven decision making across enterprise clients.",
    skills: ["Python", "TensorFlow", "PyTorch", "SQL", "MLOps"],
    posted: "1 week ago",
  },
  {
    id: "ca-001",
    title: "Cloud Solutions Architect",
    department: "Cloud Infrastructure",
    type: "Full-time",
    location: "Remote / Hyderabad",
    experience: "7+ years",
    salary: "₹35-50 LPA",
    description: "Design and implement enterprise-grade cloud architectures. Lead cloud transformation initiatives for Fortune 500 clients.",
    skills: ["AWS", "Azure", "Terraform", "Docker", "Security"],
    posted: "3 days ago",
  },
  {
    id: "pm-001",
    title: "Product Manager - AI Platform",
    department: "Product",
    type: "Full-time",
    location: "Remote / Bangalore",
    experience: "4+ years",
    salary: "₹20-35 LPA",
    description: "Drive product strategy for our AI platform suite. Work closely with engineering and design to deliver exceptional products.",
    skills: ["Product Strategy", "AI/ML", "Agile", "Analytics", "UX"],
    posted: "5 days ago",
  },
  // Fresher Roles
  {
    id: "sde-f-001",
    title: "Software Development Engineer",
    department: "Engineering",
    type: "Fresher",
    location: "Bangalore / Hybrid",
    experience: "0-1 years",
    salary: "₹6-10 LPA",
    description: "Join our engineering team to build enterprise applications. Strong foundation in DSA and programming fundamentals required.",
    skills: ["Java/Python", "DSA", "SQL", "REST APIs", "Git"],
    posted: "1 day ago",
  },
  {
    id: "da-f-001",
    title: "Data Analyst",
    department: "Data Science",
    type: "Fresher",
    location: "Mumbai / Hybrid",
    experience: "0-1 years",
    salary: "₹5-8 LPA",
    description: "Analyze business data, create dashboards, and derive insights. Perfect for graduates with strong analytical skills.",
    skills: ["SQL", "Python", "Excel", "Power BI/Tableau", "Statistics"],
    posted: "3 days ago",
  },
  {
    id: "ce-f-001",
    title: "Cloud Engineer",
    department: "Cloud Infrastructure",
    type: "Fresher",
    location: "Hyderabad / Hybrid",
    experience: "0-1 years",
    salary: "₹5-9 LPA",
    description: "Work on cloud infrastructure projects. AWS/Azure certification preferred but not mandatory.",
    skills: ["Linux", "AWS/Azure basics", "Networking", "Python", "CI/CD"],
    posted: "1 week ago",
  },
  {
    id: "qa-f-001",
    title: "Quality Assurance Engineer",
    department: "Engineering",
    type: "Fresher",
    location: "Bangalore / Hybrid",
    experience: "0-1 years",
    salary: "₹4-7 LPA",
    description: "Ensure product quality through manual and automated testing. Great opportunity to learn enterprise QA practices.",
    skills: ["Manual Testing", "Selenium basics", "SQL", "API Testing", "Agile"],
    posted: "4 days ago",
  },
  // Internship Roles
  {
    id: "int-sde-001",
    title: "Software Engineering Intern",
    department: "Engineering",
    type: "Internship",
    location: "Bangalore / Remote",
    experience: "Students (3rd/4th year)",
    salary: "₹25-40K/month",
    description: "6-month internship with hands-on experience in full-stack development. High conversion rate to full-time offers.",
    skills: ["React/Node.js", "Python", "Git", "Problem Solving", "Communication"],
    posted: "2 days ago",
  },
  {
    id: "int-ds-001",
    title: "Data Science Intern",
    department: "Data Science",
    type: "Internship",
    location: "Remote",
    experience: "Students (Final year / Masters)",
    salary: "₹30-50K/month",
    description: "Work on real ML projects with enterprise data. Mentorship from senior data scientists included.",
    skills: ["Python", "ML basics", "Statistics", "Jupyter", "Pandas"],
    posted: "5 days ago",
  },
  {
    id: "int-cloud-001",
    title: "Cloud DevOps Intern",
    department: "Cloud Infrastructure",
    type: "Internship",
    location: "Hyderabad / Remote",
    experience: "Students (3rd/4th year)",
    salary: "₹20-35K/month",
    description: "Learn enterprise DevOps practices. Work on CI/CD pipelines, infrastructure automation, and monitoring.",
    skills: ["Linux", "Docker basics", "Git", "Scripting", "Cloud basics"],
    posted: "1 week ago",
  },
  {
    id: "int-ai-001",
    title: "AI Research Intern",
    department: "AI Research",
    type: "Internship",
    location: "Remote",
    experience: "Masters/PhD students",
    salary: "₹40-60K/month",
    description: "Contribute to cutting-edge AI research. Publications and patents opportunity for exceptional work.",
    skills: ["Deep Learning", "NLP/CV", "Research", "Python", "Paper Writing"],
    posted: "3 days ago",
  },
];

const departmentStats = [
  { label: "Engineering", count: 45, icon: Code },
  { label: "Data Science", count: 28, icon: Database },
  { label: "Cloud Infrastructure", count: 22, icon: Cloud },
  { label: "AI Research", count: 15, icon: Brain },
];

const benefits = [
  { icon: Heart, title: "Health Insurance", desc: "Comprehensive coverage for you and family" },
  { icon: DollarSign, title: "Competitive Pay", desc: "Above market compensation + equity" },
  { icon: BookOpen, title: "Learning Budget", desc: "₹1L annual learning & development" },
  { icon: Clock, title: "Flexible Hours", desc: "Work when you're most productive" },
  { icon: Globe, title: "Remote First", desc: "Work from anywhere in India" },
  { icon: Award, title: "Fast Growth", desc: "Clear promotion paths every 12-18 months" },
];

const hiringProcess = [
  { step: 1, title: "Application Review", duration: "1-2 days", desc: "Resume screening by our talent team" },
  { step: 2, title: "Technical Assessment", duration: "45-60 min", desc: "Online coding/case study based on role" },
  { step: 3, title: "Technical Interview", duration: "1-2 rounds", desc: "Deep dive into your skills and projects" },
  { step: 4, title: "Culture Fit", duration: "30 min", desc: "Meet the team and discuss values" },
  { step: 5, title: "Offer", duration: "2-3 days", desc: "Competitive offer with full transparency" },
];

const Careers = () => {
  const [selectedCategory, setSelectedCategory] = useState<JobCategory>("all");
  const [isApplicationModalOpen, setIsApplicationModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<{ title?: string; id?: string }>({});

  const handleApplyClick = (jobTitle?: string, jobId?: string) => {
    setSelectedJob({ title: jobTitle, id: jobId });
    setIsApplicationModalOpen(true);
  };

  const filteredJobs = jobPositions.filter((job) => {
    if (selectedCategory === "all") return true;
    if (selectedCategory === "full-time") return job.type === "Full-time";
    if (selectedCategory === "internship") return job.type === "Internship";
    if (selectedCategory === "fresher") return job.type === "Fresher";
    return true;
  });

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Full-time": return "bg-emerald-500/10 text-emerald-400 border-emerald-500/30";
      case "Internship": return "bg-blue-500/10 text-blue-400 border-blue-500/30";
      case "Fresher": return "bg-purple-500/10 text-purple-400 border-purple-500/30";
      default: return "bg-primary/10 text-primary border-primary/30";
    }
  };

  return (
    <>
      <Helmet>
        <title>Careers at ByteHubble | Jobs, Internships & Fresher Roles</title>
        <meta
          name="description"
          content="Join ByteHubble - India's leading AI & Cloud company. Explore full-time roles, internships, and fresher opportunities in Engineering, Data Science, and Cloud."
        />
        <meta
          name="keywords"
          content="ByteHubble Careers, AI Jobs India, Cloud Engineering Jobs, Data Science Internship, Fresher Jobs, Tech Careers"
        />
        <meta property="og:title" content="Careers at ByteHubble" />
        <meta
          property="og:description"
          content="Build your career with India's leading AI & Cloud company. Explore opportunities across engineering, data science, and cloud infrastructure."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://bytehubble.ai/careers" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-20">
          {/* Hero Section */}
          <section className="relative overflow-hidden border-b border-border/30">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px]" />
            
            <div className="section-container relative z-10 py-16 md:py-24">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-4xl"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6">
                  <Rocket className="w-4 h-4" />
                  We're Hiring!
                </div>
                
                <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                  Build the Future of
                  <span className="text-gradient block">Enterprise AI</span>
                </h1>
                
                <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-8 max-w-2xl">
                  Join 100+ engineers, data scientists, and cloud architects building AI-powered solutions for Fortune 500 companies.
                </p>

                <div className="flex flex-wrap gap-4 mb-12">
                  <Button 
                    variant="glow" 
                    size="lg" 
                    className="group"
                    onClick={() => {
                      document.getElementById('open-positions')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    View Open Positions
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg"
                    onClick={() => handleApplyClick()}
                  >
                    Send Resume
                  </Button>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {departmentStats.map((stat) => (
                    <div key={stat.label} className="glass-card rounded-xl p-4 text-center">
                      <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                      <p className="text-2xl font-bold text-foreground">{stat.count}+</p>
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* Open Positions */}
          <section id="open-positions" className="py-16 md:py-24">
            <div className="section-container">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Open Positions
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Find the perfect role that matches your skills and career goals.
                </p>
              </motion.div>

              {/* Filter Tabs */}
              <Tabs defaultValue="all" className="mb-8" onValueChange={(v) => setSelectedCategory(v as JobCategory)}>
                <TabsList className="grid w-full max-w-lg mx-auto grid-cols-4 mb-8">
                  <TabsTrigger value="all" className="text-sm">
                    All ({jobPositions.length})
                  </TabsTrigger>
                  <TabsTrigger value="full-time" className="text-sm">
                    Full-time ({jobPositions.filter(j => j.type === "Full-time").length})
                  </TabsTrigger>
                  <TabsTrigger value="fresher" className="text-sm">
                    Fresher ({jobPositions.filter(j => j.type === "Fresher").length})
                  </TabsTrigger>
                  <TabsTrigger value="internship" className="text-sm">
                    Internship ({jobPositions.filter(j => j.type === "Internship").length})
                  </TabsTrigger>
                </TabsList>

                <TabsContent value={selectedCategory} className="mt-0">
                  <div className="grid gap-4">
                    {filteredJobs.map((job, index) => (
                      <motion.div
                        key={job.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <div className="glass-card rounded-xl p-6 hover:border-primary/40 transition-all duration-300 group">
                          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                            {/* Left: Job Info */}
                            <div className="flex-1">
                              <div className="flex flex-wrap items-center gap-3 mb-2">
                                <h3 className="font-heading text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                                  {job.title}
                                </h3>
                                <span className={`px-2.5 py-0.5 text-xs font-medium rounded-full border ${getTypeColor(job.type)}`}>
                                  {job.type}
                                </span>
                              </div>
                              
                              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-3">
                                <span className="flex items-center gap-1">
                                  <Building2 size={14} />
                                  {job.department}
                                </span>
                                <span className="flex items-center gap-1">
                                  <MapPin size={14} />
                                  {job.location}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Briefcase size={14} />
                                  {job.experience}
                                </span>
                                {job.salary && (
                                  <span className="flex items-center gap-1 text-primary font-medium">
                                    <DollarSign size={14} />
                                    {job.salary}
                                  </span>
                                )}
                              </div>
                              
                              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                                {job.description}
                              </p>
                              
                              <div className="flex flex-wrap gap-2">
                                {job.skills.map((skill) => (
                                  <span
                                    key={skill}
                                    className="px-2 py-0.5 bg-secondary/50 text-secondary-foreground text-xs rounded-md"
                                  >
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Right: CTA */}
                            <div className="flex items-center gap-4 lg:flex-col lg:items-end">
                              <span className="text-xs text-muted-foreground">{job.posted}</span>
                              <Button 
                                variant="hero" 
                                size="sm" 
                                className="group/btn"
                                onClick={() => handleApplyClick(job.title, job.id)}
                              >
                                Apply Now
                                <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>

              {filteredJobs.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No positions found in this category.</p>
                </div>
              )}
            </div>
          </section>

          {/* Benefits */}
          <section className="py-16 md:py-24 bg-card/50 border-y border-border/30">
            <div className="section-container">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Why Join ByteHubble?
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  We invest in our people with industry-leading benefits and growth opportunities.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <div className="glass-card rounded-xl p-6 h-full hover:border-primary/40 transition-all">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                        <benefit.icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="font-heading font-semibold text-foreground mb-2">{benefit.title}</h3>
                      <p className="text-sm text-muted-foreground">{benefit.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Hiring Process */}
          <section className="py-16 md:py-24">
            <div className="section-container">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Our Hiring Process
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Transparent and efficient — we respect your time.
                </p>
              </motion.div>

              <div className="max-w-4xl mx-auto">
                <div className="relative">
                  {/* Timeline Line */}
                  <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border hidden md:block" />
                  
                  {hiringProcess.map((stage, index) => (
                    <motion.div
                      key={stage.step}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="relative flex gap-6 mb-8 last:mb-0"
                    >
                      {/* Step Number */}
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center z-10">
                        <span className="font-bold text-primary">{stage.step}</span>
                      </div>
                      
                      {/* Content */}
                      <div className="glass-card rounded-xl p-6 flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                          <h3 className="font-heading font-semibold text-foreground">{stage.title}</h3>
                          <span className="text-xs text-primary font-medium bg-primary/10 px-2 py-1 rounded-full w-fit">
                            {stage.duration}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{stage.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
            <div className="section-container">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="glass-card rounded-2xl p-12 md:p-16 max-w-3xl mx-auto">
                  <Sparkles className="w-12 h-12 text-primary mx-auto mb-6" />
                  <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
                    Don't See the Right Role?
                  </h2>
                  <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                    We're always looking for exceptional talent. Send us your resume and we'll reach out when we have a matching opportunity.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button 
                      variant="glow" 
                      size="lg"
                      onClick={() => handleApplyClick()}
                    >
                      Send Your Resume
                      <ArrowRight size={16} />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="lg"
                      onClick={() => handleApplyClick()}
                    >
                      Contact HR
                    </Button>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        </main>
        <Footer />
      </div>

      {/* Application Modal */}
      <JobApplicationModal
        isOpen={isApplicationModalOpen}
        onClose={() => setIsApplicationModalOpen(false)}
        jobTitle={selectedJob.title}
        jobId={selectedJob.id}
      />
    </>
  );
};

export default Careers;
