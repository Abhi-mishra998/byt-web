import { motion } from "framer-motion";
import { TrendingUp, Server, Shield, Zap, Activity, BarChart3, PieChart, ArrowUpRight, ArrowDownRight, Cpu, Globe, Database, Cloud } from "lucide-react";

const metrics = [
  { 
    label: "System Health", 
    value: "99.97%", 
    change: "+0.12%", 
    isPositive: true,
    icon: Activity,
    color: "text-green-500",
    bgColor: "bg-green-500",
  },
  { 
    label: "API Response", 
    value: "42ms", 
    change: "-8ms", 
    isPositive: true,
    icon: Zap,
    color: "text-primary",
    bgColor: "bg-primary",
  },
  { 
    label: "Active Users", 
    value: "12.4K", 
    change: "+1.2K", 
    isPositive: true,
    icon: Globe,
    color: "text-neon-cyan",
    bgColor: "bg-neon-cyan",
  },
  { 
    label: "Data Processed", 
    value: "8.2TB", 
    change: "+2.1TB", 
    isPositive: true,
    icon: Database,
    color: "text-accent",
    bgColor: "bg-accent",
  },
];

const serverStats = [
  { region: "US-East", status: "operational", latency: "12ms", load: 67 },
  { region: "EU-West", status: "operational", latency: "28ms", load: 54 },
  { region: "Asia-Pacific", status: "operational", latency: "45ms", load: 72 },
  { region: "US-West", status: "operational", latency: "18ms", load: 48 },
];

const activityData = [
  { time: "00:00", value: 45 },
  { time: "04:00", value: 32 },
  { time: "08:00", value: 78 },
  { time: "12:00", value: 95 },
  { time: "16:00", value: 88 },
  { time: "20:00", value: 72 },
  { time: "Now", value: 85 },
];

export const EnterpriseDashboard = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-dots opacity-20" />
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px]" 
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
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-cyan/10 border border-neon-cyan/30 text-neon-cyan text-sm font-medium mb-6"
          >
            <BarChart3 className="w-4 h-4" />
            Live Infrastructure
          </motion.div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Enterprise-Grade <span className="text-gradient">Performance</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Real-time visibility into our global infrastructure powering enterprise operations
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Metrics Grid */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="grid grid-cols-2 gap-4">
              {metrics.map((metric, index) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="glass-card rounded-xl p-4 hover:border-primary/40 transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-8 h-8 rounded-lg ${metric.bgColor}/10 flex items-center justify-center`}>
                      <metric.icon className={`w-4 h-4 ${metric.color}`} />
                    </div>
                    <div className={`flex items-center gap-0.5 text-xs ${metric.isPositive ? 'text-green-500' : 'text-red-500'}`}>
                      {metric.isPositive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                      {metric.change}
                    </div>
                  </div>
                  <p className="font-heading text-2xl font-bold text-foreground mb-0.5">{metric.value}</p>
                  <p className="text-xs text-muted-foreground">{metric.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Mini Pie Chart Visualization */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="glass-card rounded-xl p-6 mt-4"
            >
              <div className="flex items-center gap-3 mb-4">
                <PieChart className="w-5 h-5 text-primary" />
                <span className="font-medium text-foreground">Resource Allocation</span>
              </div>
              <div className="flex items-center gap-6">
                <div className="relative w-20 h-20">
                  <svg className="w-20 h-20 -rotate-90">
                    <circle cx="40" cy="40" r="32" fill="none" stroke="hsl(var(--border))" strokeWidth="8" />
                    <motion.circle 
                      cx="40" cy="40" r="32" fill="none" 
                      stroke="hsl(var(--primary))" strokeWidth="8"
                      strokeDasharray="201"
                      initial={{ strokeDashoffset: 201 }}
                      whileInView={{ strokeDashoffset: 50 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 }}
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center font-heading font-bold text-foreground">75%</span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-muted-foreground">Compute: 45%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-neon-cyan" />
                    <span className="text-muted-foreground">Storage: 30%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    <span className="text-muted-foreground">Network: 25%</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Middle Column - Activity Chart */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="glass-card rounded-2xl p-6 h-full">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Activity className="w-5 h-5 text-primary" />
                  <span className="font-medium text-foreground">System Activity</span>
                </div>
                <span className="text-xs text-muted-foreground">Last 24h</span>
              </div>

              {/* Chart Area */}
              <div className="h-48 flex items-end justify-between gap-2 mb-4">
                {activityData.map((item, index) => (
                  <div key={index} className="flex-1 h-full flex flex-col justify-end">
                    <motion.div
                      className="w-full bg-gradient-to-t from-primary/30 to-primary rounded-t-sm relative overflow-hidden"
                      style={{ minHeight: '4px' }}
                      initial={{ height: '4px' }}
                      whileInView={{ height: `${item.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.2 + index * 0.08, ease: "easeOut" }}
                    >
                      {/* Shimmer effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-t from-transparent via-white/30 to-transparent"
                        animate={{ y: ["-100%", "100%"] }}
                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.15 }}
                      />
                    </motion.div>
                  </div>
                ))}
              </div>

              {/* Time labels */}
              <div className="flex justify-between text-xs text-muted-foreground">
                {activityData.map((item, index) => (
                  <span key={index} className="flex-1 text-center">{item.time}</span>
                ))}
              </div>

              {/* Summary */}
              <div className="mt-6 pt-4 border-t border-border/50 flex items-center justify-between">
                <div>
                  <p className="text-2xl font-heading font-bold text-foreground">2.4M</p>
                  <p className="text-xs text-muted-foreground">Total Requests</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-green-500 flex items-center gap-1">
                    <ArrowUpRight size={14} />
                    +18.2%
                  </p>
                  <p className="text-xs text-muted-foreground">vs last week</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Server Status */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-1"
          >
            <div className="glass-card rounded-2xl p-6 h-full">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Server className="w-5 h-5 text-neon-cyan" />
                  <span className="font-medium text-foreground">Global Servers</span>
                </div>
                <div className="flex items-center gap-1">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-2 h-2 rounded-full bg-green-500"
                  />
                  <span className="text-xs text-green-500">All Operational</span>
                </div>
              </div>

              <div className="space-y-4">
                {serverStats.map((server, index) => (
                  <motion.div
                    key={server.region}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="p-4 rounded-xl bg-secondary/30 border border-border/50 hover:border-neon-cyan/40 transition-all"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Cloud className="w-4 h-4 text-neon-cyan" />
                        <span className="font-medium text-foreground text-sm">{server.region}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{server.latency}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-border/50 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-neon-cyan to-primary rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${server.load}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground w-10 text-right">{server.load}%</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Summary Stats */}
              <div className="mt-6 pt-4 border-t border-border/50 grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="font-heading font-bold text-foreground">4</p>
                  <p className="text-xs text-muted-foreground">Regions</p>
                </div>
                <div>
                  <p className="font-heading font-bold text-foreground">99.9%</p>
                  <p className="text-xs text-muted-foreground">Uptime</p>
                </div>
                <div>
                  <p className="font-heading font-bold text-foreground">&lt;50ms</p>
                  <p className="text-xs text-muted-foreground">Avg Latency</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
