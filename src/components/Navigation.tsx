import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Scale, Menu, X, ChevronDown } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
} from "@/components/ui/hover-card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MegaMenuPracticeAreas } from "./navigation/MegaMenuPracticeAreas";
import { MegaMenuLocations } from "./navigation/MegaMenuLocations";
import { DropdownResources } from "./navigation/DropdownResources";
import { DropdownAbout } from "./navigation/DropdownAbout";

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300`}
      style={{
        backgroundColor: '#e8dfd6',
        boxShadow: isScrolled ? '0 4px 12px rgba(26, 95, 122, 0.15)' : '0 2px 8px rgba(26, 95, 122, 0.1)'
      }}
    >
      <div className="container px-4 mx-auto">
        <div className="flex items-center justify-between" style={{ height: '90px' }}>
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-2xl font-bold transition-colors" style={{ color: '#1a5f7a', textDecoration: 'underline', textDecorationColor: '#1a5f7a', textDecorationThickness: '2px', textUnderlineOffset: '4px' }}>
              Spurrell & Studer Law Group
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {/* Practice Areas */}
            <HoverCard openDelay={50} closeDelay={100}>
              <HoverCardTrigger asChild>
                <button className="inline-flex items-center justify-center rounded-md px-4 font-medium transition-colors" style={{ color: '#1a5f7a', height: 'auto' }}>
                  Practice Areas
                  <ChevronDown className="ml-1 h-3 w-3 transition duration-200 group-data-[state=open]:rotate-180" />
                </button>
              </HoverCardTrigger>
              <HoverCardContent side="bottom" align="start" sideOffset={6} className="p-0 w-[280px]">
                <div className="flex flex-col gap-1 p-4">
                  <Link to="/personal-injury" className="px-3 py-2 rounded-md hover:bg-accent/10 transition-colors">
                    Personal Injury
                  </Link>
                  <Link to="/criminal-defense" className="px-3 py-2 rounded-md hover:bg-accent/10 transition-colors">
                    Criminal Defense
                  </Link>
                  <Link to="/family-law" className="px-3 py-2 rounded-md hover:bg-accent/10 transition-colors">
                    Family Law
                  </Link>
                  <Link to="/police-abuse" className="px-3 py-2 rounded-md hover:bg-accent/10 transition-colors">
                    Police & Jail Abuse
                  </Link>
                </div>
              </HoverCardContent>
            </HoverCard>

            <Link
              to="/attorneys"
              className="font-medium transition-colors"
              style={{ color: '#1a5f7a' }}
            >
              Our Team
            </Link>

            <Link
              to="/blog"
              className="font-medium transition-colors"
              style={{ color: '#1a5f7a' }}
            >
              Blog
            </Link>

            <Link
              to="/about"
              className="font-medium transition-colors"
              style={{ color: '#1a5f7a' }}
            >
              About Us
            </Link>

            <Link
              to="/contact"
              className="font-medium transition-colors"
              style={{ color: '#1a5f7a' }}
            >
              Contact
            </Link>

            <Button variant="hero" asChild style={{ backgroundColor: '#1a5f7a', color: 'white' }}>
              <Link to="/contact#contact">Consultation</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6 text-foreground" />
            ) : (
              <Menu className="h-6 w-6 text-foreground" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden py-4 rounded-b-lg shadow-lg" style={{ backgroundColor: '#e8dfd6' }}>
          <div className="flex flex-col gap-4">
            <Accordion type="single" collapsible className="w-full px-4">
              <AccordionItem value="practice-areas" className="border-b-0">
                <AccordionTrigger className="font-medium py-2">
                  Practice Areas
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col gap-2 pl-4">
                    <Link to="/bankruptcy" className="py-2 font-medium text-foreground hover:text-accent transition-colors">
                      Bankruptcy
                    </Link>
                    <Link to="/personal-injury" className="py-2 font-medium text-foreground hover:text-accent transition-colors">
                      Personal Injury
                    </Link>
                    <Link to="/disability" className="py-2 font-medium text-foreground hover:text-accent transition-colors">
                      Disability
                    </Link>
                    <Link to="/family-law" className="py-2 font-medium text-foreground hover:text-accent transition-colors">
                      Family Law
                    </Link>
                    <Link to="/estate-planning" className="py-2 font-medium text-foreground hover:text-accent transition-colors">
                      Estate Planning
                    </Link>
                    <Link to="/criminal-defense" className="py-2 font-medium text-foreground hover:text-accent transition-colors">
                      Criminal Defense
                    </Link>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="locations" className="border-b-0">
                <AccordionTrigger className="font-medium py-2">
                  Locations
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col gap-2 pl-4">
                    <Link to="/locations" className="py-2 font-medium text-foreground hover:text-accent transition-colors">
                      All Locations
                    </Link>
                    <Link to="/locations/johnson-city/personal-injury" className="py-2 font-medium text-foreground hover:text-accent transition-colors">
                      Johnson City
                    </Link>
                    <Link to="/locations/bristol/personal-injury" className="py-2 font-medium text-foreground hover:text-accent transition-colors">
                      Bristol
                    </Link>
                    <Link to="/locations/kingsport/personal-injury" className="py-2 font-medium text-foreground hover:text-accent transition-colors">
                      Kingsport
                    </Link>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="resources" className="border-b-0">
                <AccordionTrigger className="font-medium py-2">
                  Resources
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col gap-2 pl-4">
                    <Link to="/blog" className="py-2 font-medium text-foreground hover:text-accent transition-colors">
                      Blog
                    </Link>
                    <Link to="/success-stories" className="py-2 font-medium text-foreground hover:text-accent transition-colors">
                      Success Stories
                    </Link>
                    <Link to="/faq" className="py-2 font-medium text-foreground hover:text-accent transition-colors">
                      FAQ
                    </Link>
                    <Link to="/bankruptcy-calculator" className="py-2 font-medium text-foreground hover:text-accent transition-colors">
                      Calculators
                    </Link>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="about" className="border-b-0">
                <AccordionTrigger className="font-medium py-2">
                  About
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col gap-2 pl-4">
                    <Link to="/about" className="py-2 font-medium text-foreground hover:text-accent transition-colors">
                      Our Story
                    </Link>
                    <Link to="/attorneys" className="py-2 font-medium text-foreground hover:text-accent transition-colors">
                      Meet Our Team
                    </Link>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <Link
              to="/contact"
              className="px-4 py-2 font-medium text-foreground hover:text-accent transition-colors"
            >
              Contact
            </Link>
            <div className="px-4">
              <Button variant="hero" className="w-full" asChild>
                <Link to="/contact#contact">Consultation</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
