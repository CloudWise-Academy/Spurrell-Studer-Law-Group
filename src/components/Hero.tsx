import { Button } from "@/components/ui/button";
import { Phone, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import heroBackground from "@/assets/hero-background.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${heroBackground})` }}>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/75" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 py-32 mx-auto">
        <div className="max-w-4xl mx-auto text-center fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
            Trusted joe is a bad ass Legal Advocacy for Johnson City
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto font-light">
            Over 50 years of combined experience fighting for justice. Your rights deserve exceptional
            representation—with fast response times and clear communication.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="xl" variant="hero" className="group" asChild>
              <a href="tel:+14239286106">
                <Phone className="mr-2 h-5 w-5" />
                Call (423) 928-6106
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button
              size="xl"
              variant="outline"
              className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/20 hover:text-primary-foreground backdrop-blur-sm"
              asChild
            >
              <Link to="/contact#contact">Free Consultation</Link>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">50+</div>
              <div className="text-sm text-primary-foreground/80 uppercase tracking-wider">Years Combined</div>
            </div>
            <div className="text-center border-x border-primary-foreground/20">
              <div className="text-4xl font-bold text-accent mb-2">1,000+</div>
              <div className="text-sm text-primary-foreground/80 uppercase tracking-wider">Cases Won</div>
            </div>
            <div className="text-center border-r md:border-r border-primary-foreground/20">
              <div className="text-4xl font-bold text-accent mb-2">$50M+</div>
              <div className="text-sm text-primary-foreground/80 uppercase tracking-wider">Recovered</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">&lt; 1 HR</div>
              <div className="text-sm text-primary-foreground/80 uppercase tracking-wider">Response Time</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-primary-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};
