import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ContactModal } from "@/components/ContactModal";
import bytehubbleLogo from "@/assets/bytehubble-logo.png";

const navLinks = [
  { label: "Solutions", href: "/#solutions", isExternal: false },
  { label: "Industries", href: "/#industries", isExternal: false },
  { label: "Testimonials", href: "/#testimonials", isExternal: false },
  { label: "Products", href: "/#products", isExternal: false },
  { label: "Training", href: "/training", isExternal: false },
  { label: "Careers", href: "/careers", isExternal: false },
  { label: "About", href: "/about", isExternal: false },
];

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle hash navigation for same-page sections
  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    
    if (href.includes("#")) {
      const [path, hash] = href.split("#");
      
      // If we're on the same page, scroll to section
      if (path === "/" && location.pathname === "/") {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }
    }
  };

  const renderNavLink = (link: typeof navLinks[0]) => {
    const isHashLink = link.href.includes("#");
    
    if (isHashLink) {
      // For hash links, use Link for the path part
      return (
        <Link
          key={link.label}
          to={link.href}
          onClick={() => handleNavClick(link.href)}
          className="text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium"
        >
          {link.label}
        </Link>
      );
    }
    
    return (
      <Link
        key={link.label}
        to={link.href}
        onClick={() => setIsMobileMenuOpen(false)}
        className="text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium"
      >
        {link.label}
      </Link>
    );
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/80 backdrop-blur-xl border-b border-border/50"
            : "bg-transparent"
        }`}
      >
        <nav className="section-container">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <img 
                src={bytehubbleLogo} 
                alt="ByteHubble Logo" 
                className="w-10 h-10 rounded-lg transition-all duration-300 group-hover:shadow-lg group-hover:shadow-primary/30"
              />
              <span className="font-heading font-semibold text-xl text-foreground">
                ByteHubble
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map(renderNavLink)}
            </div>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => setIsContactOpen(true)}>
                Contact
              </Button>
              <Button variant="glow" size="sm" onClick={() => setIsContactOpen(true)}>
                Get Started
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 text-foreground"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border"
            >
              <div className="section-container py-6 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors py-2 font-medium"
                    onClick={() => handleNavClick(link.href)}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="flex flex-col gap-3 pt-4 border-t border-border">
                  <Button 
                    variant="outline" 
                    className="w-full" 
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setIsContactOpen(true);
                    }}
                  >
                    Contact
                  </Button>
                  <Button 
                    variant="glow" 
                    className="w-full" 
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setIsContactOpen(true);
                    }}
                  >
                    Get Started
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Contact Modal */}
      <ContactModal open={isContactOpen} onOpenChange={setIsContactOpen} />
    </>
  );
};
