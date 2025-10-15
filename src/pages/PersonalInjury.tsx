import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Car, Scale, FileText, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const PersonalInjury = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="relative py-32 bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <div className="inline-flex p-4 mb-6 rounded-2xl bg-primary/10">
                <Car className="h-12 w-12 text-primary" />
              </div>
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Personal Injury Law
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Comprehensive representation for accident victims seeking justice and fair compensation
              </p>
              <div className="flex gap-4 justify-center">
                <Button size="xl" asChild>
                  <Link to="/contact">Free Consultation</Link>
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
                  Fighting for Your Rights
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  When you've been injured due to someone else's negligence, you deserve experienced legal representation that puts your interests first. Our personal injury attorneys have recovered millions in compensation for our clients.
                </p>
                <p className="text-lg text-muted-foreground">
                  We handle every aspect of your case, from investigation to settlement or trial, ensuring you receive the maximum compensation for your injuries, lost wages, and pain and suffering.
                </p>
              </div>
              <div className="space-y-4">
                <Card className="p-6 bg-gradient-subtle">
                  <div className="flex items-center gap-4">
                    <Scale className="h-8 w-8 text-primary" />
                    <div>
                      <h3 className="font-semibold text-lg">No Win, No Fee</h3>
                      <p className="text-muted-foreground">Contingency-based representation</p>
                    </div>
                  </div>
                </Card>
                <Card className="p-6 bg-gradient-subtle">
                  <div className="flex items-center gap-4">
                    <FileText className="h-8 w-8 text-primary" />
                    <div>
                      <h3 className="font-semibold text-lg">$50M+ Recovered</h3>
                      <p className="text-muted-foreground">For our clients over the years</p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Why Clients Choose Us */}
            <div className="mb-16 bg-muted/30 rounded-2xl p-8">
              <h3 className="text-2xl font-display font-bold mb-6 text-center">Why Personal Injury Clients Trust Us</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-2">&lt; 1 Hour</div>
                  <p className="text-sm text-muted-foreground">Response time during business hours</p>
                </div>
                <div className="text-center border-x border-border">
                  <div className="text-3xl font-bold text-accent mb-2">Weekly</div>
                  <p className="text-sm text-muted-foreground">Case updates—you're never left wondering</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-2">100%</div>
                  <p className="text-sm text-muted-foreground">Honest case assessments from day one</p>
                </div>
              </div>
            </div>

            {/* Cases We Handle */}
            <div>
              <h2 className="text-4xl font-display font-bold mb-12 text-center">
                Cases We Handle
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Link to="/personal-injury/auto-accidents">
                  <Card className="p-6 hover-lift border-border/50 h-full cursor-pointer">
                    <h3 className="font-semibold mb-2">Auto Accidents</h3>
                    <p className="text-sm text-muted-foreground">Car, truck, and motorcycle crashes</p>
                  </Card>
                </Link>
                <Link to="/personal-injury/slip-and-fall">
                  <Card className="p-6 hover-lift border-border/50 h-full cursor-pointer">
                    <h3 className="font-semibold mb-2">Slip & Fall</h3>
                    <p className="text-sm text-muted-foreground">Premises liability claims</p>
                  </Card>
                </Link>
                <Link to="/personal-injury/workplace-injuries">
                  <Card className="p-6 hover-lift border-border/50 h-full cursor-pointer">
                    <h3 className="font-semibold mb-2">Workplace Injuries</h3>
                    <p className="text-sm text-muted-foreground">Workers' comp and third-party claims</p>
                  </Card>
                </Link>
                <Link to="/personal-injury/wrongful-death">
                  <Card className="p-6 hover-lift border-border/50 h-full cursor-pointer">
                    <h3 className="font-semibold mb-2">Wrongful Death</h3>
                    <p className="text-sm text-muted-foreground">Justice for families</p>
                  </Card>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="contact" className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto max-w-4xl text-center">
            <Phone className="h-16 w-16 text-primary mx-auto mb-6" />
            <h2 className="text-4xl font-display font-bold mb-6">
              Get Your Free Case Evaluation
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Don't wait. Contact us today for a free, no-obligation consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" asChild>
                <Link to="/contact">Schedule Consultation</Link>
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

export default PersonalInjury;
