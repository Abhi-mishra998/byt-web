import { motion } from "framer-motion";
import { Quote, Award, TrendingDown, Users, Linkedin, Twitter, ArrowRight } from "lucide-react";
import founderBg from "@/assets/founder-bg.png";

const achievements = [
  {
    icon: TrendingDown,
    value: "$40M+",
    label: "Cloud Costs Saved",
    gradient: "from-neon-green to-primary",
  },
  {
    icon: Users,
    value: "50+",
    label: "Enterprise Clients",
    gradient: "from-primary to-neon-cyan",
  },
  {
    icon: Award,
    value: "15+",
    label: "Years Experience",
    gradient: "from-neon-cyan to-neon-purple",
  },
];

export const Founder = () => {
  return (
    <section className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid opacity-10" />
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[200px]" 
      />
      <motion.div 
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 12, repeat: Infinity }}
        className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-neon-purple/10 rounded-full blur-[150px]" 
      />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium uppercase tracking-wider text-sm mb-4">
            Leadership
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Meet Our <span className="text-gradient">Founder</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 relative"
          >
            <div className="relative max-w-sm mx-auto lg:mx-0">
              {/* Glow Effect */}
              <motion.div 
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-neon-purple/30 rounded-3xl blur-2xl" 
              />
              
              {/* Image Container */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative glass-card rounded-3xl overflow-hidden border-primary/20"
              >
                <img 
                  src={founderBg} 
                  alt="Suresh Babu Avula - Founder & CEO" 
                  className="w-full aspect-[4/5] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                
                {/* Name Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-card to-transparent">
                  <h3 className="font-heading text-2xl font-bold text-foreground">
                    Suresh Babu Avula
                  </h3>
                  <p className="text-primary font-medium">Founder & CEO</p>
                  
                  {/* Social Links */}
                  <div className="flex gap-3 mt-4">
                    <motion.a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors"
                    >
                      <Linkedin size={18} />
                    </motion.a>
                    <motion.a
                      href="https://twitter.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors"
                    >
                      <Twitter size={18} />
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            {/* Quote */}
            <div className="glass-card rounded-2xl p-6 md:p-8 mb-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl" />
              <Quote className="w-10 h-10 text-primary/30 mb-4" />
              <p className="font-heading text-xl md:text-2xl text-foreground font-medium italic leading-relaxed relative z-10">
                "Technology should amplify human potential, not replace it. Our mission is to build AI systems that empower enterprises to achieve what was previously impossible."
              </p>
            </div>

            {/* Bio */}
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              A visionary technologist with over 15 years of experience architecting 
              enterprise-scale AI and cloud solutions. Led digital transformation 
              initiatives for Fortune 500 companies, delivering measurable ROI 
              and operational excellence across banking, healthcare, and manufacturing sectors.
            </p>

            {/* Achievement Stats */}
            <div className="grid grid-cols-3 gap-4 md:gap-6">
              {achievements.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="glass-card rounded-xl p-4 md:p-5 text-center group hover:border-primary/40 transition-all duration-300"
                >
                  <motion.div 
                    className={`w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br ${item.gradient} p-[1px] mx-auto mb-3`}
                  >
                    <div className="w-full h-full rounded-xl bg-card flex items-center justify-center">
                      <item.icon className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                    </div>
                  </motion.div>
                  <p className="font-heading text-2xl md:text-3xl font-bold text-gradient mb-1">
                    {item.value}
                  </p>
                  <p className="text-muted-foreground text-xs md:text-sm">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-8"
            >
              <motion.a
                href="/about"
                whileHover={{ x: 5 }}
                className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
              >
                Learn more about our team
                <ArrowRight size={16} />
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
