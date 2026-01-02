import { Helmet } from "react-helmet-async";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { Partners } from "@/components/sections/Partners";
import { EnterpriseDashboard } from "@/components/sections/EnterpriseDashboard";
import { EnterpriseMetrics } from "@/components/sections/EnterpriseMetrics";
import { Solutions } from "@/components/sections/Solutions";
import { Impact } from "@/components/sections/Impact";
import { Industries } from "@/components/sections/Industries";
import { Testimonials } from "@/components/sections/Testimonials";
import { Founder } from "@/components/sections/Founder";
import { Products } from "@/components/sections/Products";
import { FinalCTA } from "@/components/sections/FinalCTA";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>ByteHubble | Enterprise AI, Data & Cloud Solutions</title>
        <meta
          name="description"
          content="Transform your enterprise with ByteHubble's AI-native architectures, intelligent agents, and cloud platforms engineered for scale and security."
        />
        <meta name="keywords" content="Enterprise AI, Cloud Infrastructure, Data Platforms, AI Agents, Digital Transformation, Cloud Optimization" />
        
        {/* OpenGraph */}
        <meta property="og:title" content="ByteHubble | Enterprise AI, Data & Cloud Solutions" />
        <meta property="og:description" content="Transform your enterprise with AI-native architectures, intelligent agents, and cloud platforms engineered for scale." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://bytehubble.ai" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="ByteHubble | Enterprise AI Solutions" />
        <meta name="twitter:description" content="Premium AI, Data, and Cloud Infrastructure solutions for enterprise transformation." />
        
        {/* Canonical */}
        <link rel="canonical" href="https://bytehubble.ai" />
        
        {/* JSON-LD Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "ByteHubble Pvt. Ltd.",
            "url": "https://bytehubble.ai",
            "logo": "https://bytehubble.ai/logo.png",
            "sameAs": [
              "https://bytehubble.com",
              "https://bytehubble.in"
            ],
            "contactPoint": {
              "@type": "ContactPoint",
              "email": "support@bytehubble.ai",
              "contactType": "customer service"
            }
          })}
        </script>
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <TrustStrip />
          <Partners />
          <Testimonials />
          <EnterpriseDashboard />
          <EnterpriseMetrics />
          <Solutions />
          <Impact />
          <Industries />
          <Founder />
          <Products />
          <FinalCTA />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
