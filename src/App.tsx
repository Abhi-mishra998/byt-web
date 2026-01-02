import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import Training from "./pages/Training";
import CorporateTraining from "./pages/training/CorporateTraining";
import InstitutionalPrograms from "./pages/training/InstitutionalPrograms";
import ExecutiveAI from "./pages/training/ExecutiveAI";
import EnterpriseGenerativeAI from "./pages/training/EnterpriseGenerativeAI";
import Careers from "./pages/Careers";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/training" element={<Training />} />
            <Route path="/training/corporate" element={<CorporateTraining />} />
            <Route
              path="/training/corporate/enterprise-generative-ai"
              element={<EnterpriseGenerativeAI />}
            />
            <Route
              path="/training/institutional"
              element={<InstitutionalPrograms />}
            />
            <Route path="/training/executive" element={<ExecutiveAI />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/about" element={<About />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
