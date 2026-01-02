import { motion } from "framer-motion";

const partners = [
  { name: "InfoSpoke" },
  { name: "OpenSourceDB" },
  { name: "Lowtouch.ai" },
  { name: "CloudControl" },
  { name: "ChatBucket" },
  { name: "Paycio" },
];

export const Partners = () => {
  return (
    <section className="py-16 md:py-20 bg-card relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-grid opacity-5" />
      
      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3">
            Trusted by Our <span className="text-gradient">Partners</span>
          </h2>
          <p className="text-muted-foreground text-sm md:text-base max-w-xl mx-auto">
            Collaborating with industry leaders to deliver enterprise excellence
          </p>
        </motion.div>

        {/* Partners Grid */}
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 lg:gap-14 max-w-4xl mx-auto">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="px-6 py-3 rounded-lg border border-border/30 bg-background/50 backdrop-blur-sm hover:border-primary/40 hover:bg-primary/5 transition-all duration-300">
                <span className="font-heading font-semibold text-base md:text-lg text-muted-foreground group-hover:text-foreground transition-colors">
                  {partner.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
