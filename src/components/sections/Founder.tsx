import { motion } from "framer-motion";
import { Award, TrendingDown, Users } from "lucide-react";

const achievements = [
  {
    icon: TrendingDown,
    value: "$40M+",
    label: "Cloud costs saved",
  },
  {
    icon: Users,
    value: "50+",
    label: "Enterprise clients",
  },
  {
    icon: Award,
    value: "15+",
    label: "Years experience",
  },
];

export const Founder = () => {
  return (
    <section className="py-24 bg-card">
      <div className="section-container">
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
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              A visionary technologist with over 15 years of experience architecting 
              enterprise-scale AI and cloud solutions. Led digital transformation 
              initiatives for Fortune 500 companies, delivering measurable ROI 
              and operational excellence.
            </p>

            {/* Achievement Stats */}
            <div className="grid grid-cols-3 gap-6">
              {achievements.map((item) => (
                <div key={item.label} className="text-center">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-3">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <p className="font-heading text-2xl font-bold text-foreground">
                    {item.value}
                  </p>
                  <p className="text-muted-foreground text-xs">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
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
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 blur-3xl" />
              <div className="relative glass-card rounded-3xl p-8 h-full flex items-center justify-center border-primary/30">
                <div className="text-center">
                  <div className="w-32 h-32 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6 border-2 border-primary/30">
                    <span className="font-heading text-4xl font-bold text-primary">SA</span>
                  </div>
                  <p className="font-heading text-lg text-foreground font-semibold">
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
