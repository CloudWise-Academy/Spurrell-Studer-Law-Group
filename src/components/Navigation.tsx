import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Scale, Menu, X, Phone, ChevronDown } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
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
      {/* Utility Header */}
      <div className="hidden lg:block border-b border-border/50">
        <div className="container px-4 mx-auto">
          <div className="flex items-center justify-end h-10 text-sm">
            <div className="flex items-center gap-6 text-muted-foreground">
              <a href="tel:423-555-0100" className="flex items-center gap-2 hover:text-accent transition-colors">
                <Phone className="h-4 w-4" />
                (423) 555-0100
              </a>
              <span>Mon-Fri: 8AM-6PM</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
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
          <div className="hidden lg:flex items-center gap-6">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="font-medium">
                    Practice Areas
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <MegaMenuPracticeAreas />
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="font-medium">
                    Locations
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <MegaMenuLocations />
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="font-medium">
                    Resources
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <DropdownResources />
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="font-medium">
                    About
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <DropdownAbout />
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <Link
              to="/contact"
              className="font-medium text-foreground hover:text-accent transition-colors"
            >
              Contact
            </Link>

            <Button variant="hero" size="lg" asChild>
              <Link to="/contact">Free Consultation</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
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
        <div className="lg:hidden fixed inset-0 top-20 bg-background/98 backdrop-blur-xl overflow-y-auto z-50 animate-fade-in">
          <div className="container px-4 py-6">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="practice-areas">
                <AccordionTrigger className="text-lg font-semibold">
                  Practice Areas
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 pl-4">
                    <Link to="/bankruptcy" className="block py-2 text-muted-foreground hover:text-accent">
                      Bankruptcy
                    </Link>
                    <Link to="/personal-injury" className="block py-2 text-muted-foreground hover:text-accent">
                      Personal Injury
                    </Link>
                    <Link to="/disability" className="block py-2 text-muted-foreground hover:text-accent">
                      Disability
                    </Link>
                    <Link to="/family-law" className="block py-2 text-muted-foreground hover:text-accent">
                      Family Law
                    </Link>
                    <Link to="/estate-planning" className="block py-2 text-muted-foreground hover:text-accent">
                      Estate Planning
                    </Link>
                    <Link to="/criminal-defense" className="block py-2 text-muted-foreground hover:text-accent">
                      Criminal Defense
                    </Link>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="locations">
                <AccordionTrigger className="text-lg font-semibold">
                  Locations
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 pl-4">
                    <Link to="/locations" className="block py-2 text-muted-foreground hover:text-accent">
                      All Locations
                    </Link>
                    <Link to="/locations/johnson-city-personal-injury" className="block py-2 text-muted-foreground hover:text-accent">
                      Johnson City
                    </Link>
                    <Link to="/locations/bristol-personal-injury" className="block py-2 text-muted-foreground hover:text-accent">
                      Bristol
                    </Link>
                    <Link to="/locations/kingsport-personal-injury" className="block py-2 text-muted-foreground hover:text-accent">
                      Kingsport
                    </Link>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="resources">
                <AccordionTrigger className="text-lg font-semibold">
                  Resources
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 pl-4">
                    <Link to="/blog" className="block py-2 text-muted-foreground hover:text-accent">
                      Blog
                    </Link>
                    <Link to="/success-stories" className="block py-2 text-muted-foreground hover:text-accent">
                      Success Stories
                    </Link>
                    <Link to="/faq" className="block py-2 text-muted-foreground hover:text-accent">
                      FAQ
                    </Link>
                    <Link to="/bankruptcy-calculator" className="block py-2 text-muted-foreground hover:text-accent">
                      Calculators
                    </Link>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="about">
                <AccordionTrigger className="text-lg font-semibold">
                  About
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 pl-4">
                    <Link to="/about" className="block py-2 text-muted-foreground hover:text-accent">
                      Our Story
                    </Link>
                    <Link to="/attorneys" className="block py-2 text-muted-foreground hover:text-accent">
                      Meet Our Team
                    </Link>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <div className="mt-6 space-y-4 pt-6 border-t">
              <Link
                to="/contact"
                className="block text-lg font-semibold text-foreground hover:text-accent"
              >
                Contact
              </Link>

              <a
                href="tel:423-555-0100"
                className="flex items-center gap-2 text-accent font-semibold text-lg"
              >
                <Phone className="h-5 w-5" />
                (423) 555-0100
              </a>

              <Button variant="hero" size="lg" className="w-full" asChild>
                <Link to="/contact">Free Consultation</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
