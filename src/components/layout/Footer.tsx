import { Mail, Linkedin, Twitter, Github } from "lucide-react";

const footerLinks = {
  company: [
    { label: "About", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "mailto:support@bytehubble.ai" },
  ],
  solutions: [
    { label: "AI Strategy", href: "/#solutions" },
    { label: "Data Platforms", href: "/#solutions" },
    { label: "Cloud Optimization", href: "/#solutions" },
    { label: "Training Programs", href: "/training" },
  ],
  industries: [
    { label: "Financial Services", href: "/#industries" },
    { label: "Healthcare", href: "/#industries" },
    { label: "Manufacturing", href: "/#industries" },
    { label: "Retail", href: "/#industries" },
  ],
};

const domains = ["bytehubble.ai", "bytehubble.com", "bytehubble.in"];

export const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-neon-cyan flex items-center justify-center">
                <span className="text-primary-foreground font-heading font-bold text-xl">b</span>
              </div>
              <span className="font-heading font-semibold text-xl text-foreground">
                ByteHubble
              </span>
            </div>
            <p className="text-muted-foreground mb-6 max-w-sm">
              Premium AI, Data, and Cloud Infrastructure solutions for enterprise transformation.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions Links */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">Solutions</h4>
            <ul className="space-y-3">
              {footerLinks.solutions.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries Links */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">Industries</h4>
            <ul className="space-y-3">
              {footerLinks.industries.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            {domains.map((domain, i) => (
              <span key={domain}>
                {domain}
                {i < domains.length - 1 && <span className="ml-4 text-border">|</span>}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Mail size={14} />
            <a href="mailto:support@bytehubble.ai" className="hover:text-primary transition-colors">
              support@bytehubble.ai
            </a>
          </div>
        </div>

        <div className="mt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} ByteHubble Pvt. Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
