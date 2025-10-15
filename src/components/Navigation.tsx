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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-lg"
          : "bg-background/80 backdrop-blur-sm"
      }`}
    >
      <div className="container px-4 mx-auto">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <Scale className="h-8 w-8 text-accent transition-colors" />
            <span className="text-2xl font-bold text-foreground transition-colors">
              Premier Law
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {/* Practice Areas */}
            <HoverCard openDelay={50} closeDelay={100}>
              <HoverCardTrigger asChild>
                <button className="group inline-flex h-10 items-center justify-center rounded-md px-4 text-sm font-medium text-foreground hover:text-accent transition-colors">
                  Practice Areas
                  <ChevronDown className="ml-1 h-3 w-3 transition duration-200 group-data-[state=open]:rotate-180" />
                </button>
              </HoverCardTrigger>
              <HoverCardContent side="bottom" align="start" sideOffset={6} className="p-0 w-[600px]">
                <MegaMenuPracticeAreas />
              </HoverCardContent>
            </HoverCard>

            {/* Locations */}
            <HoverCard openDelay={50} closeDelay={100}>
              <HoverCardTrigger asChild>
                <button className="group inline-flex h-10 items-center justify-center rounded-md px-4 text-sm font-medium text-foreground hover:text-accent transition-colors">
                  Locations
                  <ChevronDown className="ml-1 h-3 w-3 transition duration-200 group-data-[state=open]:rotate-180" />
                </button>
              </HoverCardTrigger>
              <HoverCardContent side="bottom" align="start" sideOffset={6} className="p-0 w-[500px]">
                <MegaMenuLocations />
              </HoverCardContent>
            </HoverCard>

            {/* Resources */}
            <HoverCard openDelay={50} closeDelay={100}>
              <HoverCardTrigger asChild>
                <button className="group inline-flex h-10 items-center justify-center rounded-md px-4 text-sm font-medium text-foreground hover:text-accent transition-colors">
                  Resources
                  <ChevronDown className="ml-1 h-3 w-3 transition duration-200 group-data-[state=open]:rotate-180" />
                </button>
              </HoverCardTrigger>
              <HoverCardContent side="bottom" align="start" sideOffset={6} className="p-0 w-[280px]">
                <DropdownResources />
              </HoverCardContent>
            </HoverCard>

            {/* About */}
            <HoverCard openDelay={50} closeDelay={100}>
              <HoverCardTrigger asChild>
                <button className="group inline-flex h-10 items-center justify-center rounded-md px-4 text-sm font-medium text-foreground hover:text-accent transition-colors">
                  About
                  <ChevronDown className="ml-1 h-3 w-3 transition duration-200 group-data-[state=open]:rotate-180" />
                </button>
              </HoverCardTrigger>
              <HoverCardContent side="bottom" align="start" sideOffset={6} className="p-0 w-auto">
                <DropdownAbout />
              </HoverCardContent>
            </HoverCard>

            <Link
              to="/contact"
              className="font-medium text-foreground hover:text-accent transition-colors"
            >
              Contact
            </Link>

            <Button variant="hero" asChild>
              <Link to="/contact#contact">Free Consultation</Link>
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
        <div className="md:hidden py-4 bg-background/95 backdrop-blur-md rounded-b-lg shadow-lg">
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
                <Link to="/contact#contact">Free Consultation</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
