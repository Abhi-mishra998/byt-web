import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Mail, Linkedin, Twitter, Github } from "lucide-react";
import bytehubbleLogo from "@/assets/bytehubble-logo.png";
import { ContactModal } from "@/components/ContactModal";

const footerLinks = {
  company: [
    {
      label: "About",
      href: "/about",
      isExternal: false,
      isHash: false,
      isContact: false,
    },
    {
      label: "Careers",
      href: "/careers",
      isExternal: false,
      isHash: false,
      isContact: false,
    },
    {
      label: "Contact",
      href: "#",
      isExternal: false,
      isHash: false,
      isContact: true,
    },
  ],
  solutions: [
    {
      label: "AI Strategy",
      href: "/#solutions",
      isExternal: false,
      isHash: true,
      isContact: false,
    },
    {
      label: "Data Platforms",
      href: "/#solutions",
      isExternal: false,
      isHash: true,
      isContact: false,
    },
    {
      label: "Cloud Optimization",
      href: "/#solutions",
      isExternal: false,
      isHash: true,
      isContact: false,
    },
    {
      label: "Training Programs",
      href: "/training",
      isExternal: false,
      isHash: false,
      isContact: false,
    },
  ],
  industries: [
    {
      label: "Financial Services",
      href: "/#industries",
      isExternal: false,
      isHash: true,
      isContact: false,
    },
    {
      label: "Healthcare",
      href: "/#industries",
      isExternal: false,
      isHash: true,
      isContact: false,
    },
    {
      label: "Manufacturing",
      href: "/#industries",
      isExternal: false,
      isHash: true,
      isContact: false,
    },
    {
      label: "Retail",
      href: "/#industries",
      isExternal: false,
      isHash: true,
      isContact: false,
    },
  ],
};

const domains = ["bytehubble.ai", "bytehubble.com", "bytehubble.in"];

const FooterLink = ({
  link,
  onContactClick,
}: {
  link: {
    label: string;
    href: string;
    isExternal: boolean;
    isHash: boolean;
    isContact: boolean;
  };
  onContactClick: () => void;
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleHashClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const [path, hash] = href.split("#");

    if (location.pathname === "/") {
      const element = document.getElementById(hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  };

  if (link.isContact) {
    return (
      <button
        onClick={onContactClick}
        className="text-muted-foreground hover:text-foreground transition-colors text-left">
        {link.label}
      </button>
    );
  }

  if (link.isExternal) {
    return (
      <a
        href={link.href}
        className="text-muted-foreground hover:text-foreground transition-colors">
        {link.label}
      </a>
    );
  }

  if (link.isHash) {
    return (
      <button
        onClick={(e) => handleHashClick(e, link.href)}
        className="text-muted-foreground hover:text-foreground transition-colors text-left">
        {link.label}
      </button>
    );
  }

  return (
    <Link
      to={link.href}
      className="text-muted-foreground hover:text-foreground transition-colors">
      {link.label}
    </Link>
  );
};

export const Footer = () => {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <footer className="bg-card border-t border-border">
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6 w-fit">
              <img
                src={bytehubbleLogo}
                alt="ByteHubble Logo"
                className="w-10 h-10 rounded-lg"
              />
              <span className="font-heading font-semibold text-xl text-foreground">
                ByteHubble
              </span>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-sm">
              Premium AI, Data, and Cloud Infrastructure solutions for
              enterprise transformation.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                aria-label="Twitter">
                <Twitter size={18} />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                aria-label="GitHub">
                <Github size={18} />
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <FooterLink
                    link={link}
                    onContactClick={() => setIsContactOpen(true)}
                  />
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions Links */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">
              Solutions
            </h4>
            <ul className="space-y-3">
              {footerLinks.solutions.map((link) => (
                <li key={link.label}>
                  <FooterLink
                    link={link}
                    onContactClick={() => setIsContactOpen(true)}
                  />
                </li>
              ))}
            </ul>
          </div>

          {/* Industries Links */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">
              Industries
            </h4>
            <ul className="space-y-3">
              {footerLinks.industries.map((link) => (
                <li key={link.label}>
                  <FooterLink
                    link={link}
                    onContactClick={() => setIsContactOpen(true)}
                  />
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">
              Locations
            </h4>
            <div className="space-y-4">
              <div>
                <h5 className="font-medium text-foreground mb-2">USA</h5>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  42381 Dogwood Glen Sq
                  <br />
                  Sterling, VA 20166, USA
                </p>
              </div>
              <div>
                <h5 className="font-medium text-foreground mb-2">Hyderabad</h5>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Elite Business Center, 13th Floor #12A02B
                  <br />
                  Manjeera Trinity Corporate, KPHB Phase-3
                  <br />
                  Hyderabad - 500072
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            {domains.map((domain, i) => (
              <span key={domain}>
                {domain}
                {i < domains.length - 1 && (
                  <span className="ml-4 text-border">|</span>
                )}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Mail size={14} />
            <a
              href="mailto:support@bytehubble.ai"
              className="hover:text-primary transition-colors">
              support@bytehubble.ai
            </a>
          </div>
        </div>

        <div className="mt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} ByteHubble Pvt. Ltd. All rights reserved.
        </div>
      </div>

      <ContactModal open={isContactOpen} onOpenChange={setIsContactOpen} />
    </footer>
  );
};
