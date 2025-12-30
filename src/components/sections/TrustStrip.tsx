import { motion } from "framer-motion";
import { Building2, Globe, Shield, Zap, Server, TrendingUp, Users, Cloud, Database, ArrowUpRight } from "lucide-react";

const logos = [
  { name: "Global Finance Corp", icon: Building2, industry: "Banking" },
  { name: "TechScale Solutions", icon: Globe, industry: "Technology" },
  { name: "SecureCloud Inc", icon: Shield, industry: "Security" },
  { name: "DataFlow Systems", icon: Zap, industry: "Analytics" },
  { name: "Enterprise Networks", icon: Server, industry: "Infrastructure" },
];

const stats = [
  { value: "50+", label: "Enterprise Clients", icon: Users, trend: "+12 this year" },
  { value: "$40M+", label: "Cloud Costs Saved", icon: Cloud, trend: "+$8M YoY" },
  { value: "99.9%", label: "Uptime SLA", icon: TrendingUp, trend: "Industry leading" },
  { value: "15+", label: "Years Experience", icon: Database, trend: "Since 2009" },
];

// Mini chart data for visualization
const chartData = [35, 45, 40, 60, 55, 70, 65, 80, 75, 90, 85, 95];

export const TrustStrip = () => {
  return (
    <section className="py-24 bg-card/50 border-y border-border/50 overflow-hidden relative">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid opacity-10" />
      <motion.div 
        animate={{ opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[120px]" 
      />
      <motion.div 
        animate={{ opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-accent/10 rounded-full blur-[100px]" 
      />

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-4"
          >
            <Shield className="w-4 h-4" />
            Enterprise Trusted
          </motion.div>
          <p className="text-muted-foreground text-lg">
            Trusted by leading enterprises across industries
          </p>
        </motion.div>

        {/* Logo Grid with Enhanced Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-16"
        >
          {logos.map((logo, index) => (
            <motion.div
              key={logo.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <motion.div
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="glass-card rounded-xl p-6 flex flex-col items-center justify-center gap-3 hover:border-primary/40 transition-all duration-300 group relative overflow-hidden"
              >
                {/* Hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 mb-2">
                    <logo.icon className="w-7 h-7 text-primary" />
                  </div>
                  <span className="text-sm text-foreground font-medium text-center block">
                    {logo.name}
                  </span>
                  <span className="text-xs text-muted-foreground text-center block">
                    {logo.industry}
                  </span>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats with Mini Visualizations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
            >
              <motion.div
                whileHover={{ y: -4 }}
                className="glass-card rounded-2xl p-6 hover:border-primary/40 transition-all duration-300 relative overflow-hidden group"
              >
                {/* Mini Chart Background */}
                <div className="absolute bottom-0 left-0 right-0 h-16 flex items-end justify-between px-2 opacity-20 group-hover:opacity-40 transition-opacity">
                  {chartData.map((value, i) => (
                    <motion.div
                      key={i}
                      className="w-1.5 bg-primary rounded-t"
                      initial={{ height: 0 }}
                      whileInView={{ height: `${value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.5 + i * 0.05 }}
                    />
                  ))}
                </div>

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center">
                      <stat.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex items-center gap-1 text-xs text-primary bg-primary/10 px-2 py-1 rounded-full">
                      <ArrowUpRight size={12} />
                      {stat.trend}
                    </div>
                  </div>
                  
                  <p className="font-heading text-3xl md:text-4xl font-bold text-gradient mb-1">
                    {stat.value}
                  </p>
                  <p className="text-muted-foreground text-sm">{stat.label}</p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Real-time Activity Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 flex items-center justify-center gap-4"
        >
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-green-500"
            />
            <span className="text-sm text-muted-foreground">Live Systems</span>
          </div>
          <div className="w-px h-4 bg-border" />
          <span className="text-sm text-muted-foreground">
            Processing <span className="text-primary font-semibold">2.4M</span> requests/day
          </span>
          <div className="w-px h-4 bg-border" />
          <span className="text-sm text-muted-foreground">
            <span className="text-primary font-semibold">12</span> active deployments
          </span>
        </motion.div>
      </div>
    </section>
  );
};
