import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { GraduationCap, ArrowRight } from "lucide-react";

export const Training = () => {
  return (
    <section id="training" className="py-16 bg-card">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <div className="glass-card rounded-2xl p-8 md:p-12 border-border/50 hover:border-primary/30 transition-all duration-500">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-20 h-20 rounded-2xl bg-secondary flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-10 h-10 text-muted-foreground" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="font-heading text-2xl font-semibold text-foreground mb-3">
                  Corporate Training Programs
                </h3>
                <p className="text-muted-foreground mb-6">
                  Upskill your teams with customized AI, data engineering, and cloud 
                  training programs designed for enterprise professionals.
                </p>
                <Button variant="outline" className="group">
                  Explore Training Programs
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
