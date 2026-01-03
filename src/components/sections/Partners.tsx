import { motion } from "framer-motion";
import { Building2 } from "lucide-react";

import InfoSpokeLogo from "@/assets/logo/InfoSpoke.png";
import OpenSourceDBLogo from "@/assets/logo/OpenSourceDB.png";
import LowtouchAiLogo from "@/assets/logo/lowtouch.ai.png";
import CloudControlLogo from "@/assets/logo/CloudControl.png";
import ChatBucketLogo from "@/assets/logo/ChatBucket.png";
import PaycioLogo from "@/assets/logo/Paycio.png";

const partners = [
  { name: "InfoSpoke", tagline: "Digital Transformation", logo: InfoSpokeLogo },
  {
    name: "OpenSourceDB",
    tagline: "Database Solutions",
    logo: OpenSourceDBLogo,
  },
  { name: "Lowtouch.ai", tagline: "AI Automation", logo: LowtouchAiLogo },
  { name: "CloudControl", tagline: "Cloud Management", logo: CloudControlLogo },
  { name: "ChatBucket", tagline: "AI Communication", logo: ChatBucketLogo },
  { name: "Paycio", tagline: "Crypto Payments", logo: PaycioLogo },
];

// Duplicate for seamless loop
const duplicatedPartners = [...partners, ...partners];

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
          className="text-center mb-12">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-4">
            <Building2 className="w-4 h-4" />
            Strategic Partnerships
          </motion.div>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3">
            Trusted by Our <span className="text-gradient">Partners</span>
          </h2>
          <p className="text-muted-foreground text-sm md:text-base max-w-xl mx-auto">
            Collaborating with industry leaders to deliver enterprise excellence
          </p>
        </motion.div>

        {/* Animated Marquee Container */}
        <div className="relative">
          {/* Gradient Fade Edges */}
          <div className="absolute left-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-r from-card to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-l from-card to-transparent z-10 pointer-events-none" />

          {/* Scrolling Partners */}
          <div className="overflow-hidden">
            <motion.div
              className="flex gap-6 md:gap-8"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                x: {
                  duration: 25,
                  repeat: Infinity,
                  ease: "linear",
                },
              }}>
              {duplicatedPartners.map((partner, index) => (
                <motion.div
                  key={`${partner.name}-${index}`}
                  whileHover={{ scale: 1.05, y: -4 }}
                  className="flex-shrink-0 group cursor-pointer">
                  <div className="px-8 py-5 rounded-xl border border-border/10 bg-blue shadow-sm hover:shadow-md hover:border-primary/60 transition-all duration-300 min-w-[180px] md:min-w-[200px]">
                    <div className="flex flex-col items-center text-center gap-2">
                      {/* Partner Logo - Replace with actual logos */}
                      {partner.logo ? (
                        <img
                          src={partner.logo}
                          alt={`${partner.name} logo`}
                          className="w-12 h-12 object-contain"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center group-hover:from-primary/30 group-hover:to-accent/20 transition-all">
                          <span className="font-heading font-bold text-lg text-primary">
                            {partner.name.charAt(0)}
                          </span>
                        </div>
                      )}
                      <span className="font-heading font-semibold text-base md:text-lg text-foreground group-hover:text-primary transition-colors">
                        {partner.name}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {partner.tagline}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Static Grid for Mobile (Alternative View) */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4 md:hidden">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group">
              <div className="p-4 rounded-xl border border-border/30 bg-background/50 hover:border-primary/40 hover:bg-primary/5 transition-all duration-300 text-center">
                {partner.logo ? (
                  <img
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    className="w-10 h-10 object-contain mx-auto mb-2"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center mx-auto mb-2">
                    <span className="font-heading font-bold text-sm text-primary">
                      {partner.name.charAt(0)}
                    </span>
                  </div>
                )}
                <span className="font-heading font-medium text-sm text-foreground group-hover:text-primary transition-colors block">
                  {partner.name}
                </span>
                <span className="text-xs text-muted-foreground">
                  {partner.tagline}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
