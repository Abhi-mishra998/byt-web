import { Helmet } from "react-helmet-async";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Training as TrainingSection } from "@/components/sections/Training";
import { FinalCTA } from "@/components/sections/FinalCTA";

const Training = () => {
  return (
    <>
      <Helmet>
        <title>Enterprise AI Training | ByteHubble</title>
        <meta
          name="description"
          content="Executive-ready AI, Cloud, and Data training programs for enterprises and institutions. Corporate upskilling, leadership programs, and capability building."
        />
        <meta name="keywords" content="Enterprise AI Training, Corporate Training, AI Upskilling, Cloud Training, Data Engineering Training, Executive AI Programs" />
        
        <meta property="og:title" content="Enterprise AI Training | ByteHubble" />
        <meta property="og:description" content="Executive-ready programs designed to drive real-world AI, Cloud, and Data adoption." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://bytehubble.ai/training" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Enterprise AI Training | ByteHubble" />
        
        <link rel="canonical" href="https://bytehubble.ai/training" />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-20">
          <TrainingSection />
          <FinalCTA />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Training;
