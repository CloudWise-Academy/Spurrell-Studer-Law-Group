import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Home, Shield, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const EstatePlanning = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="relative py-32 bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <div className="inline-flex p-4 mb-6 rounded-2xl bg-primary/10">
                <Home className="h-12 w-12 text-primary" />
              </div>
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Estate Planning
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Secure your legacy with comprehensive wills, trusts, and estate administration
              </p>
              <div className="flex gap-4 justify-center">
                <Button size="xl" asChild>
                  <Link to="/contact#contact">Plan Your Estate</Link>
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
                  Protect Your Family's Future
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Estate planning isn't just for the wealthy—it's essential for anyone who wants to protect their loved ones and ensure their wishes are honored. Our experienced attorneys create comprehensive estate plans tailored to your unique circumstances.
                </p>
                <p className="text-lg text-muted-foreground">
                  From simple wills to complex trust structures, we help you minimize taxes, avoid probate, and provide for your family's financial security.
                </p>
              </div>
              <div className="space-y-4">
                <Card className="p-6 bg-gradient-subtle">
                  <div className="flex items-center gap-4">
                    <Shield className="h-8 w-8 text-primary" />
                    <div>
                      <h3 className="font-semibold text-lg">Asset Protection</h3>
                      <p className="text-muted-foreground">Safeguard your wealth</p>
                    </div>
                  </div>
                </Card>
                <Card className="p-6 bg-gradient-subtle">
                  <div className="flex items-center gap-4">
                    <Home className="h-8 w-8 text-primary" />
                    <div>
                      <h3 className="font-semibold text-lg">Family First</h3>
                      <p className="text-muted-foreground">Personalized planning</p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Services */}
            <div>
              <h2 className="text-4xl font-display font-bold mb-12 text-center">
                Estate Planning Services
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  "Wills & Testaments",
                  "Revocable Living Trusts",
                  "Irrevocable Trusts",
                  "Powers of Attorney",
                  "Healthcare Directives",
                  "Probate Administration",
                  "Estate Tax Planning",
                  "Asset Protection Planning",
                  "Special Needs Trusts"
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
              Start Planning for Tomorrow, Today
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Schedule a consultation to discuss your estate planning needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" asChild>
                <Link to="/contact#contact">Begin Planning</Link>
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

export default EstatePlanning;
