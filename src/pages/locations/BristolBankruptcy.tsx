import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const BristolBankruptcy = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent mb-6">
                <MapPin className="h-4 w-4" />
                <span className="font-semibold">Bristol, TN</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Bankruptcy Attorney in Bristol
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Experienced bankruptcy representation for Bristol, Tennessee residents
              </p>
              <Link to="/contact">
                <Button size="lg" variant="hero">
                  Free Consultation
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto space-y-12">
              <div>
                <h2 className="text-4xl font-display font-bold mb-6">Bristol Bankruptcy Lawyers You Can Trust</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  Bristol residents facing financial hardship have a trusted local advocate. Our bankruptcy attorneys serve families 
                  on both sides of State Street—Tennessee and Virginia—helping Bristol residents eliminate debt, stop foreclosure, 
                  and rebuild their financial lives through Chapter 7 and Chapter 13 bankruptcy.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We're familiar with the Bristol community and understand the economic challenges affecting local families. Whether 
                  you live in Bristol Tennessee, Bristol Virginia, Bluff City, or surrounding Sullivan County areas, we're here to help.
                </p>
              </div>

              <div className="bg-muted/30 p-8 rounded-lg">
                <h3 className="text-2xl font-display font-bold mb-6">Why Bristol Residents Choose Us</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Bristol-Area Expertise</h4>
                      <p className="text-muted-foreground">Serving Bristol TN/VA and Sullivan County for 15+ years</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Stop Foreclosure Fast</h4>
                      <p className="text-muted-foreground">Protect your Bristol home with immediate bankruptcy filing</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Local Court Knowledge</h4>
                      <p className="text-muted-foreground">Experienced with Eastern District TN and Western District VA bankruptcy courts</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Flexible Payment Plans</h4>
                      <p className="text-muted-foreground">Affordable options for Bristol families</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Common Reasons Bristol Residents File Bankruptcy</h2>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span>Medical bills from Bristol Regional Medical Center or Ballad Health</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span>Foreclosure threats on Bristol homes and properties</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span>Job loss or reduced income affecting Bristol area workers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span>Credit card debt and high-interest personal loans</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span>Vehicle repossession and auto loan deficiencies</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span>Business debts and failed entrepreneurial ventures</span>
                  </li>
                </ul>
              </div>

              <Card className="p-8 bg-accent/5 border-accent/20">
                <h3 className="text-2xl font-display font-bold mb-4">Bristol Bankruptcy Court Information</h3>
                <p className="text-muted-foreground mb-4">
                  <strong>Tennessee residents:</strong> Cases are filed in the U.S. Bankruptcy Court, Eastern District of Tennessee. 
                  341 meetings typically occur in nearby Greeneville or Kingsport.
                </p>
                <p className="text-muted-foreground">
                  <strong>Virginia residents:</strong> Cases are filed in the U.S. Bankruptcy Court, Western District of Virginia, 
                  with proceedings in Abingdon, VA.
                </p>
                <p className="text-muted-foreground mt-4">
                  We handle bankruptcy filings for Bristol residents on both sides of State Street and guide you through the 
                  entire process regardless of which state you reside in.
                </p>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-display font-bold mb-6">Bristol Bankruptcy Help Is Just a Call Away</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Get debt relief and financial freedom. Schedule your free consultation with our Bristol bankruptcy attorneys today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact">
                  <Button size="lg" variant="hero">
                    Schedule Free Consultation
                  </Button>
                </Link>
                <Link to="/bankruptcy">
                  <Button size="lg" variant="outline">
                    Learn About Bankruptcy
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default BristolBankruptcy;
