import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { 
  Target, 
  Shield, 
  Layers, 
  Database, 
  Handshake,
  Award,
  Building2,
  Globe,
  TrendingUp
} from "lucide-react";

const values = [
  {
    icon: Award,
    title: "Engineering Excellence",
    description: "Engineering excellence over shortcuts",
  },
  {
    icon: Shield,
    title: "Security by Design",
    description: "Security and governance by design",
  },
  {
    icon: Layers,
    title: "Scalable Systems",
    description: "Scalable systems, not quick fixes",
  },
  {
    icon: Database,
    title: "Data-Driven",
    description: "Data-driven decision making",
  },
  {
    icon: Handshake,
    title: "Long-Term Partnerships",
    description: "Long-term partnerships over transactions",
  },
];

const leadershipStats = [
  { value: "18+", label: "Years Experience" },
  { value: "$40M+", label: "Cost Optimization Delivered" },
  { value: "Fortune 500", label: "Enterprise Clients" },
  { value: "Gov. of India", label: "Advisory Roles" },
];

const About = () => {
  return (
    <>
      <Helmet>
        <title>About ByteHubble | Enterprise AI & Cloud Infrastructure</title>
        <meta
          name="description"
          content="ByteHubble is an enterprise AI, Data, and Cloud Infrastructure company helping organizations design, build, and scale intelligent digital systems."
        />
        <meta name="keywords" content="Enterprise AI, Cloud Infrastructure, Data Engineering, Digital Transformation, AI Architecture" />
        
        <meta property="og:title" content="About ByteHubble" />
        <meta property="og:description" content="Enterprise AI, Data, and Cloud Infrastructure company building scalable, secure digital systems." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://bytehubble.ai/about" />
        
        <link rel="canonical" href="https://bytehubble.ai/about" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-20">
          <section className="bg-background relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-dots opacity-20" />
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[150px]" />

            <div className="section-container relative z-10 py-16 md:py-24">
              {/* Hero Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="max-w-4xl mb-20"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-primary" strokeWidth={1.5} />
                  </div>
                  <span className="text-sm text-muted-foreground font-medium uppercase tracking-wider">
                    Company
                  </span>
                </div>
                <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                  About <span className="text-gradient">ByteHubble</span>
                </h1>
                <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
                  ByteHubble is an enterprise AI, Data, and Cloud Infrastructure company helping organizations design, build, and scale intelligent digital systems.
                </p>
              </motion.div>

              {/* Mission Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-24"
              >
                <div className="glass-card rounded-2xl p-10 md:p-14 max-w-4xl">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Target className="w-5 h-5 text-primary" strokeWidth={1.5} />
                    </div>
                    <h2 className="font-heading text-xl font-semibold text-foreground">
                      Our Mission
                    </h2>
                  </div>
                  <p className="text-foreground/90 text-xl md:text-2xl leading-relaxed font-light">
                    Empowering startups, enterprises, and institutions to build scalable, secure, and data-driven products through innovation, strategy, and AI excellence.
                  </p>
                </div>
              </motion.div>

              {/* Leadership Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-24"
              >
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
                  Leadership with Proven Enterprise Impact
                </h2>
                <p className="text-muted-foreground mb-10 max-w-2xl">
                  Guided by experience building and scaling enterprise systems globally.
                </p>

                <div className="glass-card rounded-2xl p-8 md:p-10">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Leader Info */}
                    <div className="lg:col-span-2">
                      <div className="flex items-start gap-6 mb-8">
                        <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center shrink-0">
                          <span className="font-heading font-bold text-2xl text-primary">SA</span>
                        </div>
                        <div>
                          <h3 className="font-heading text-xl md:text-2xl font-bold text-foreground mb-1">
                            Suresh Babu Avula
                          </h3>
                          <p className="text-primary font-medium mb-1">
                            Founder & CEO, ByteHubble Pvt. Ltd.
                          </p>
                          <p className="text-muted-foreground text-sm">
                            Enterprise AI Architect | Fractional CTO
                          </p>
                        </div>
                      </div>

                      <p className="text-foreground/80 leading-relaxed mb-6">
                        Tech entrepreneur and enterprise AI architect with 18+ years of experience leading digital transformation, AI, and multi-cloud data strategies. Built and scaled products across AI, Blockchain, and FinTech.
                      </p>
                      <p className="text-foreground/80 leading-relaxed">
                        Delivered $40+ Million in cloud and infrastructure cost optimization globally. Advisor to Government of India initiatives and Fortune 500 enterprises.
                      </p>
                    </div>

                    {/* Stats */}
                    <div className="lg:col-span-1">
                      <div className="grid grid-cols-2 gap-4">
                        {leadershipStats.map((stat) => (
                          <div
                            key={stat.label}
                            className="p-4 rounded-xl bg-secondary/30 border border-border/50 text-center"
                          >
                            <p className="font-heading font-bold text-xl text-primary mb-1">
                              {stat.value}
                            </p>
                            <p className="text-muted-foreground text-xs">
                              {stat.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Vision & Values Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-24"
              >
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
                  Our Vision & Values
                </h2>
                <p className="text-muted-foreground mb-10 max-w-2xl">
                  The principles that guide how we build and partner.
                </p>

                {/* Vision */}
                <div className="glass-card rounded-2xl p-8 md:p-10 mb-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                      <Globe className="w-5 h-5 text-accent" strokeWidth={1.5} />
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-foreground">
                      Vision
                    </h3>
                  </div>
                  <p className="text-foreground/90 text-lg md:text-xl leading-relaxed font-light">
                    To become a trusted global partner for building intelligent, secure, and scalable AI-driven enterprises.
                  </p>
                </div>

                {/* Values Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {values.map((value, index) => (
                    <motion.div
                      key={value.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                    >
                      <div className="glass-card rounded-xl p-6 h-full hover:border-primary/40 transition-all duration-300">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                          <value.icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
                        </div>
                        <h4 className="font-heading font-semibold text-foreground text-sm mb-2">
                          {value.title}
                        </h4>
                        <p className="text-muted-foreground text-xs leading-relaxed">
                          {value.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Closing Statement */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="glass-card rounded-2xl p-10 md:p-14 max-w-3xl mx-auto">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 mx-auto">
                    <TrendingUp className="w-7 h-7 text-primary" strokeWidth={1.5} />
                  </div>
                  <p className="text-foreground/90 text-lg md:text-xl leading-relaxed font-light">
                    ByteHubble partners with organizations that take AI, data, and infrastructure seriously.
                  </p>
                </div>
              </motion.div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default About;
