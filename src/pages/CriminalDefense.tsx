import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Scale, Shield, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const CriminalDefense = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="relative py-32 bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <div className="inline-flex p-4 mb-6 rounded-2xl bg-primary/10">
                <Scale className="h-12 w-12 text-primary" />
              </div>
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Criminal Defense
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Aggressive defense protecting your rights and freedom at every stage
              </p>
              <div className="flex gap-4 justify-center">
                <Button size="xl" asChild>
                  <Link to="/contact#contact">24/7 Emergency Line</Link>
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
                  Your Rights, Our Mission
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  When facing criminal charges, the stakes couldn't be higher. Your freedom, reputation, and future are on the line. Our experienced criminal defense attorneys provide aggressive representation from arrest through trial.
                </p>
                <p className="text-lg text-muted-foreground">
                  We challenge every piece of evidence, protect your constitutional rights, and fight tirelessly for the best possible outcome in your case.
                </p>
              </div>
              <div className="space-y-4">
                <Card className="p-6 bg-gradient-subtle">
                  <div className="flex items-center gap-4">
                    <Shield className="h-8 w-8 text-primary" />
                    <div>
                      <h3 className="font-semibold text-lg">24/7 Availability</h3>
                      <p className="text-muted-foreground">Emergency legal assistance</p>
                    </div>
                  </div>
                </Card>
                <Card className="p-6 bg-gradient-subtle">
                  <div className="flex items-center gap-4">
                    <Scale className="h-8 w-8 text-primary" />
                    <div>
                      <h3 className="font-semibold text-lg">Trial-Ready</h3>
                      <p className="text-muted-foreground">Proven courtroom experience</p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Cases We Handle */}
            <div>
              <h2 className="text-4xl font-display font-bold mb-12 text-center">
                Criminal Charges We Defend
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  "DUI/DWI",
                  "Drug Offenses",
                  "Assault & Battery",
                  "Theft & Burglary",
                  "Domestic Violence",
                  "White Collar Crimes",
                  "Sex Crimes",
                  "Weapons Charges",
                  "Juvenile Offenses"
                ].map((charge, index) => (
                  <Card key={index} className="p-6 hover-lift border-border/50">
                    <p className="font-semibold">{charge}</p>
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
              Don't Face Criminal Charges Alone
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Time is critical. Contact us immediately for aggressive legal defense.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" asChild>
                <Link to="/contact#contact">Get Legal Help Now</Link>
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

export default CriminalDefense;
