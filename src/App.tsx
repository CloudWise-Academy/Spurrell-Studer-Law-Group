import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import PersonalInjury from "./pages/PersonalInjury";
import FamilyLaw from "./pages/FamilyLaw";
import CriminalDefense from "./pages/CriminalDefense";
import BusinessLaw from "./pages/BusinessLaw";
import EstatePlanning from "./pages/EstatePlanning";
import MedicalMalpractice from "./pages/MedicalMalpractice";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/personal-injury" element={<PersonalInjury />} />
          <Route path="/family-law" element={<FamilyLaw />} />
          <Route path="/criminal-defense" element={<CriminalDefense />} />
          <Route path="/business-law" element={<BusinessLaw />} />
          <Route path="/estate-planning" element={<EstatePlanning />} />
          <Route path="/medical-malpractice" element={<MedicalMalpractice />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
