import { motion } from "framer-motion";
import { 
  TrendingUp, 
  Globe, 
  ShieldCheck, 
  Clock, 
  Users, 
  Award,
  Building2,
  Zap,
  CheckCircle2,
  ArrowUpRight,
  BarChart3,
  Target
} from "lucide-react";

const enterpriseStats = [
  {
    label: "Enterprise Clients",
    value: "50+",
    subtext: "Fortune 500 & Government",
    icon: Building2,
    trend: "+12 this year",
    color: "primary",
  },
  {
    label: "Cloud Cost Savings",
    value: "$40M+",
    subtext: "Delivered to clients",
    icon: TrendingUp,
    trend: "+$8M YoY",
    color: "accent",
  },
  {
    label: "System Uptime",
    value: "99.97%",
    subtext: "SLA guaranteed",
    icon: ShieldCheck,
    trend: "Industry leading",
    color: "neon-cyan",
  },
  {
    label: "Response Time",
    value: "<50ms",
    subtext: "Average latency",
    icon: Clock,
    trend: "-15ms vs 2023",
    color: "neon-purple",
  },
];

const capabilities = [
  { name: "AI/ML Solutions", percentage: 95, projects: 180 },
  { name: "Cloud Infrastructure", percentage: 92, projects: 240 },
  { name: "Data Engineering", percentage: 88, projects: 165 },
  { name: "Security & Compliance", percentage: 97, projects: 120 },
];

const certifications = [
  "AWS Partner",
  "Google Cloud",
  "Azure Certified",
  "ISO 27001",
  "SOC 2 Type II",
  "GDPR Compliant",
];

const clientLogos = [
  { name: "Financial Services", count: 15 },
  { name: "Healthcare", count: 12 },
  { name: "Government", count: 8 },
  { name: "Technology", count: 18 },
  { name: "Manufacturing", count: 10 },
];

const monthlyData = [
  { month: "Jan", value: 65, ai: 45, cloud: 55 },
  { month: "Feb", value: 72, ai: 52, cloud: 60 },
  { month: "Mar", value: 78, ai: 58, cloud: 65 },
  { month: "Apr", value: 85, ai: 65, cloud: 72 },
  { month: "May", value: 82, ai: 62, cloud: 70 },
  { month: "Jun", value: 90, ai: 70, cloud: 78 },
  { month: "Jul", value: 88, ai: 68, cloud: 76 },
  { month: "Aug", value: 95, ai: 75, cloud: 82 },
  { month: "Sep", value: 92, ai: 72, cloud: 80 },
  { month: "Oct", value: 98, ai: 78, cloud: 85 },
  { month: "Nov", value: 96, ai: 76, cloud: 84 },
  { month: "Dec", value: 100, ai: 82, cloud: 90 },
];

export const EnterpriseMetrics = () => {
  return (
    <section className="py-24 bg-card/30 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid opacity-10" />
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.03, 0.08, 0.03] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[200px]" 
      />
      <motion.div 
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.03, 0.08, 0.03] }}
        transition={{ duration: 12, repeat: Infinity, delay: 2 }}
        className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-neon-purple/20 rounded-full blur-[180px]" 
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
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent text-sm font-medium mb-6"
          >
            <BarChart3 className="w-4 h-4" />
            Enterprise Impact
          </motion.div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Proven <span className="text-gradient">Results</span> at Scale
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Measurable outcomes delivered to enterprises worldwide
          </p>
        </motion.div>

        {/* Main Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {enterpriseStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass-card rounded-2xl p-6 hover:border-primary/40 transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-${stat.color}/10 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <stat.icon className={`w-6 h-6 text-${stat.color}`} />
                </div>
                <div className="flex items-center gap-1 text-xs text-green-500 bg-green-500/10 px-2 py-1 rounded-full">
                  <ArrowUpRight size={12} />
                  {stat.trend}
                </div>
              </div>
              <p className="font-heading text-4xl font-bold text-gradient mb-1">{stat.value}</p>
              <p className="text-foreground font-medium mb-1">{stat.label}</p>
              <p className="text-xs text-muted-foreground">{stat.subtext}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Capabilities Progress */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-2xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Target className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-heading text-xl font-semibold text-foreground">Core Capabilities</h3>
                <p className="text-sm text-muted-foreground">Project success rate by domain</p>
              </div>
            </div>

            <div className="space-y-5">
              {capabilities.map((cap, index) => (
                <motion.div
                  key={cap.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-foreground font-medium text-sm">{cap.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-muted-foreground">{cap.projects} projects</span>
                      <span className="text-primary font-semibold">{cap.percentage}%</span>
                    </div>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-primary to-neon-cyan rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${cap.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Summary */}
            <div className="mt-6 pt-6 border-t border-border/50 flex items-center justify-between">
              <div>
                <p className="text-2xl font-heading font-bold text-foreground">705+</p>
                <p className="text-xs text-muted-foreground">Total Projects Delivered</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-green-500 flex items-center gap-1 justify-end">
                  <CheckCircle2 size={14} />
                  93% Success Rate
                </p>
                <p className="text-xs text-muted-foreground">On-time delivery</p>
              </div>
            </div>
          </motion.div>

          {/* Annual Performance Chart */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-2xl p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-neon-cyan/10 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-neon-cyan" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold text-foreground">Annual Growth</h3>
                  <p className="text-sm text-muted-foreground">2024 Performance Metrics</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-muted-foreground">AI Solutions</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-neon-cyan" />
                  <span className="text-muted-foreground">Cloud</span>
                </div>
              </div>
            </div>

            {/* Chart */}
            <div className="h-48 flex items-end justify-between gap-1.5">
              {monthlyData.map((item, index) => (
                <div key={index} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full flex flex-col gap-0.5" style={{ height: '100%' }}>
                    <motion.div
                      className="w-full bg-gradient-to-t from-primary/40 to-primary rounded-t relative overflow-hidden"
                      initial={{ height: 0 }}
                      whileInView={{ height: `${item.ai}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.1 + index * 0.05 }}
                    />
                    <motion.div
                      className="w-full bg-gradient-to-t from-neon-cyan/40 to-neon-cyan rounded-t"
                      initial={{ height: 0 }}
                      whileInView={{ height: `${item.cloud - item.ai}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.2 + index * 0.05 }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Month Labels */}
            <div className="flex justify-between mt-3 text-xs text-muted-foreground">
              {monthlyData.map((item, index) => (
                <span key={index} className="flex-1 text-center">{item.month}</span>
              ))}
            </div>

            {/* Summary */}
            <div className="mt-6 pt-6 border-t border-border/50 grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="font-heading font-bold text-foreground text-lg">+47%</p>
                <p className="text-xs text-muted-foreground">YoY Growth</p>
              </div>
              <div>
                <p className="font-heading font-bold text-foreground text-lg">$12.5M</p>
                <p className="text-xs text-muted-foreground">Revenue 2024</p>
              </div>
              <div>
                <p className="font-heading font-bold text-foreground text-lg">180+</p>
                <p className="text-xs text-muted-foreground">New Clients</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section - Certifications & Industry Distribution */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                <Award className="w-5 h-5 text-accent" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-foreground">Certifications</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {certifications.map((cert, index) => (
                <motion.span
                  key={cert}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="px-3 py-2 rounded-lg bg-secondary/50 border border-border/50 text-sm text-foreground hover:border-primary/40 transition-colors"
                >
                  {cert}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Industry Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-card rounded-2xl p-6 lg:col-span-2"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-neon-purple/10 flex items-center justify-center">
                <Globe className="w-5 h-5 text-neon-purple" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground">Industry Distribution</h3>
                <p className="text-sm text-muted-foreground">Clients across sectors</p>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              {clientLogos.map((industry, index) => (
                <motion.div
                  key={industry.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  className="text-center p-4 rounded-xl bg-secondary/30 border border-border/50 hover:border-primary/40 transition-colors"
                >
                  <p className="font-heading text-2xl font-bold text-primary mb-1">{industry.count}</p>
                  <p className="text-xs text-muted-foreground">{industry.name}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Live Activity Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm"
        >
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-green-500"
            />
            <span className="text-muted-foreground">All Systems Operational</span>
          </div>
          <div className="w-px h-4 bg-border hidden sm:block" />
          <span className="text-muted-foreground">
            <span className="text-primary font-semibold">24/7</span> Enterprise Support
          </span>
          <div className="w-px h-4 bg-border hidden sm:block" />
          <span className="text-muted-foreground">
            <span className="text-primary font-semibold">4</span> Global Data Centers
          </span>
          <div className="w-px h-4 bg-border hidden sm:block" />
          <span className="text-muted-foreground">
            <span className="text-primary font-semibold">SOC 2</span> Compliant
          </span>
        </motion.div>
      </div>
    </section>
  );
};