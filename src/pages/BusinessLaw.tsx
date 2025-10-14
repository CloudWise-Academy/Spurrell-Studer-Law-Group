import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Briefcase, TrendingUp, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const BusinessLaw = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="relative py-32 bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <div className="inline-flex p-4 mb-6 rounded-2xl bg-primary/10">
                <Briefcase className="h-12 w-12 text-primary" />
              </div>
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Business Law
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Strategic counsel for contracts, disputes, and business formation
              </p>
              <div className="flex gap-4 justify-center">
                <Button size="xl" asChild>
                  <Link to="/contact">Schedule Consultation</Link>
                </Button>
                <Button size="xl" variant="outline" asChild>
                  <Link to="/">Back to Home</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Overview Section */}
        <section className="py-24">
          <div className="container px-4 mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-4xl font-display font-bold mb-6">
                  Your Business Partner in Law
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  From startups to established enterprises, we provide comprehensive legal counsel that protects your business interests and promotes growth. Our business attorneys understand the complexities of modern commerce.
                </p>
                <p className="text-lg text-muted-foreground">
                  We offer proactive legal strategies to minimize risks, resolve disputes efficiently, and position your business for long-term success.
                </p>
              </div>
              <div className="space-y-4">
                <Card className="p-6 bg-gradient-subtle">
                  <div className="flex items-center gap-4">
                    <TrendingUp className="h-8 w-8 text-primary" />
                    <div>
                      <h3 className="font-semibold text-lg">Growth-Focused</h3>
                      <p className="text-muted-foreground">Strategic business counsel</p>
                    </div>
                  </div>
                </Card>
                <Card className="p-6 bg-gradient-subtle">
                  <div className="flex items-center gap-4">
                    <Briefcase className="h-8 w-8 text-primary" />
                    <div>
                      <h3 className="font-semibold text-lg">Industry Expertise</h3>
                      <p className="text-muted-foreground">Diverse sector experience</p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Services */}
            <div>
              <h2 className="text-4xl font-display font-bold mb-12 text-center">
                Business Legal Services
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  "Business Formation",
                  "Contract Drafting & Review",
                  "Mergers & Acquisitions",
                  "Commercial Litigation",
                  "Employment Law",
                  "Intellectual Property",
                  "Real Estate Transactions",
                  "Regulatory Compliance",
                  "Partnership Disputes"
                ].map((service, index) => (
                  <Card key={index} className="p-6 hover-lift border-border/50">
                    <p className="font-semibold">{service}</p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="contact" className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto max-w-4xl text-center">
            <Phone className="h-16 w-16 text-primary mx-auto mb-6" />
            <h2 className="text-4xl font-display font-bold mb-6">
              Partner With Experienced Business Attorneys
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Protect your business with strategic legal guidance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" asChild>
                <Link to="/contact">Book Consultation</Link>
              </Button>
              <Button size="xl" variant="outline" asChild>
                <a href="tel:+14235551234">(423) 555-1234</a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default BusinessLaw;
