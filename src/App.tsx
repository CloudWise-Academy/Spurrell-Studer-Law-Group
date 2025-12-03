import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { HelmetProvider } from "react-helmet-async";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import About from "./pages/About";
import Attorneys from "./pages/Attorneys";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";
import Locations from "./pages/Locations";
import Bankruptcy from "./pages/Bankruptcy";
import Chapter7Bankruptcy from "./pages/Chapter7Bankruptcy";
import Chapter13Bankruptcy from "./pages/Chapter13Bankruptcy";
import BankruptcyFAQ from "./pages/BankruptcyFAQ";
import Disability from "./pages/Disability";
import SSDIApplication from "./pages/SSDIApplication";
import SSDIAppeals from "./pages/SSDIAppeals";
import DisabilityFAQ from "./pages/DisabilityFAQ";
import PersonalInjury from "./pages/PersonalInjury";
import AutoAccidents from "./pages/AutoAccidents";
import SlipAndFall from "./pages/SlipAndFall";
import WorkplaceInjuries from "./pages/WorkplaceInjuries";
import WrongfulDeath from "./pages/WrongfulDeath";
import FamilyLaw from "./pages/FamilyLaw";
import CriminalDefense from "./pages/CriminalDefense";
import PoliceAbuse from "@/pages/PoliceAbuse";
import TennesseeDUI from "@/pages/TennesseeDUI";
import BusinessLaw from "./pages/BusinessLaw";
import EstatePlanning from "./pages/EstatePlanning";
import MedicalMalpractice from "./pages/MedicalMalpractice";
import JohnsonCityBankruptcy from "./pages/locations/JohnsonCityBankruptcy";
import BristolBankruptcy from "./pages/locations/BristolBankruptcy";
import KingsportBankruptcy from "./pages/locations/KingsportBankruptcy";
import JohnsonCityDisability from "./pages/locations/JohnsonCityDisability";
import BristolDisability from "./pages/locations/BristolDisability";
import KingsportDisability from "./pages/locations/KingsportDisability";
import JohnsonCityPersonalInjury from "./pages/locations/JohnsonCityPersonalInjury";
import BristolPersonalInjury from "./pages/locations/BristolPersonalInjury";
import KingsportPersonalInjury from "./pages/locations/KingsportPersonalInjury";
import Blog from "./pages/Blog";
import SuccessStories from "./pages/SuccessStories";
import BankruptcyCalculator from "./pages/BankruptcyCalculator";
import DisabilityAssessment from "./pages/DisabilityAssessment";
import InjuryEstimator from "./pages/InjuryEstimator";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import Sitemap from "./pages/Sitemap";
import OurProcess from "./pages/OurProcess";
import CostAndFees from "./pages/CostAndFees";
import { SupportChatbot } from "@/components/SupportChatbot";

const queryClient = new QueryClient();

const HashScroll = () => {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 0);
      }
    } else {
      // default to top on route change without hash
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location]);
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <HelmetProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <HashScroll />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/our-process" element={<OurProcess />} />
            <Route path="/cost-and-fees" element={<CostAndFees />} />
            <Route path="/about" element={<About />} />
            <Route path="/attorneys" element={<Attorneys />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/locations" element={<Locations />} />
            <Route path="/bankruptcy" element={<Bankruptcy />} />
            <Route path="/bankruptcy/chapter-7" element={<Chapter7Bankruptcy />} />
            <Route path="/bankruptcy/chapter-13" element={<Chapter13Bankruptcy />} />
            <Route path="/bankruptcy/faq" element={<BankruptcyFAQ />} />
            <Route path="/disability" element={<Disability />} />
            <Route path="/disability/application" element={<SSDIApplication />} />
            <Route path="/disability/appeals" element={<SSDIAppeals />} />
            <Route path="/disability/faq" element={<DisabilityFAQ />} />
            <Route path="/personal-injury" element={<PersonalInjury />} />
            <Route path="/personal-injury/auto-accidents" element={<AutoAccidents />} />
            <Route path="/personal-injury/slip-and-fall" element={<SlipAndFall />} />
            <Route path="/personal-injury/workplace-injuries" element={<WorkplaceInjuries />} />
            <Route path="/personal-injury/wrongful-death" element={<WrongfulDeath />} />
            <Route path="/family-law" element={<FamilyLaw />} />
            <Route path="/criminal-defense" element={<CriminalDefense />} />
            <Route path="/business-law" element={<BusinessLaw />} />
            <Route path="/estate-planning" element={<EstatePlanning />} />
            <Route path="/medical-malpractice" element={<MedicalMalpractice />} />
            <Route path="/police-abuse" element={<PoliceAbuse />} />
            <Route path="/blog/tennessee-dui" element={<TennesseeDUI />} />
            <Route path="/locations/johnson-city/bankruptcy" element={<JohnsonCityBankruptcy />} />
            <Route path="/locations/bristol/bankruptcy" element={<BristolBankruptcy />} />
            <Route path="/locations/kingsport/bankruptcy" element={<KingsportBankruptcy />} />
            <Route path="/locations/johnson-city/disability" element={<JohnsonCityDisability />} />
            <Route path="/locations/bristol/disability" element={<BristolDisability />} />
            <Route path="/locations/kingsport/disability" element={<KingsportDisability />} />
            <Route path="/locations/johnson-city/personal-injury" element={<JohnsonCityPersonalInjury />} />
            <Route path="/locations/bristol/personal-injury" element={<BristolPersonalInjury />} />
            <Route path="/locations/kingsport/personal-injury" element={<KingsportPersonalInjury />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/success-stories" element={<SuccessStories />} />
            <Route path="/bankruptcy-calculator" element={<BankruptcyCalculator />} />
            <Route path="/disability-assessment" element={<DisabilityAssessment />} />
            <Route path="/injury-estimator" element={<InjuryEstimator />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/sitemap" element={<Sitemap />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          {/* Global chat bubble */}
          <SupportChatbot />
        </TooltipProvider>
      </HelmetProvider>
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;
