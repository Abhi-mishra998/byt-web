import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export const Founder = () => {
  return (
    <section className="py-24 bg-card relative overflow-hidden">
      {/* Background Effects */}
      <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[200px]" 
      />

      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-primary font-medium uppercase tracking-wider text-sm mb-4">
              Leadership
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
              Meet Our Founder
            </h2>
            <div className="mb-8">
              <h3 className="font-heading text-2xl font-semibold text-foreground mb-2">
                Suresh Babu Avula
              </h3>
              <p className="text-primary font-medium">Founder & CEO</p>
            </div>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              A visionary technologist with over 15 years of experience architecting 
              enterprise-scale AI and cloud solutions. Led digital transformation 
              initiatives for Fortune 500 companies, delivering measurable ROI 
              and operational excellence.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Under his leadership, ByteHubble has helped enterprises save over $40M+ in cloud costs 
              while building production-grade AI systems that drive real business value.
            </p>
          </motion.div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              <motion.div 
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/20 via-transparent to-neon-purple/20 blur-3xl" 
              />
              <div className="relative glass-card rounded-3xl p-8 h-full flex flex-col items-center justify-center border-primary/30">
                {/* Avatar */}
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-neon-purple p-[2px] mb-6"
                >
                  <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                    <span className="font-heading text-4xl font-bold text-gradient">SA</span>
                  </div>
                </motion.div>

                {/* Quote */}
                <div className="text-center">
                  <Quote className="w-8 h-8 text-primary/30 mx-auto mb-4" />
                  <p className="font-heading text-lg text-foreground font-medium italic leading-relaxed">
                    "Technology should amplify human potential, not replace it."
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
