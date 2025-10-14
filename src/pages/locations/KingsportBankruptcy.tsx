import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const KingsportBankruptcy = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent mb-6">
                <MapPin className="h-4 w-4" />
                <span className="font-semibold">Kingsport, TN</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Bankruptcy Attorney in Kingsport
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Trusted bankruptcy solutions for Kingsport residents and Sullivan County families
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
                <h2 className="text-4xl font-display font-bold mb-6">Kingsport Bankruptcy Attorneys Fighting for You</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  Kingsport residents drowning in debt don't have to suffer alone. Our experienced bankruptcy lawyers serve 
                  Kingsport and all of Sullivan County, helping local families eliminate overwhelming debt, stop foreclosure, 
                  and achieve financial freedom through Chapter 7 and Chapter 13 bankruptcy.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We understand Kingsport's economy and the challenges facing working families in the Model City. From medical 
                  debt to job losses, we've helped hundreds of Kingsport residents get the fresh start they deserve.
                </p>
              </div>

              <div className="bg-muted/30 p-8 rounded-lg">
                <h3 className="text-2xl font-display font-bold mb-6">Why Kingsport Families Trust Us</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Local Kingsport Experience</h4>
                      <p className="text-muted-foreground">15+ years serving Kingsport and Sullivan County residents</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Stop Foreclosure Immediately</h4>
                      <p className="text-muted-foreground">Protect your Kingsport home with bankruptcy filing</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Greeneville Court Expertise</h4>
                      <p className="text-muted-foreground">Familiar with the Eastern District TN bankruptcy court procedures</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Affordable Services</h4>
                      <p className="text-muted-foreground">Payment plans for Kingsport clients</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Why Kingsport Residents File Bankruptcy</h2>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span>Medical bills from Holston Valley Medical Center and local healthcare providers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span>Foreclosure on Kingsport homes in Colonial Heights, Bloomingdale, and other neighborhoods</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span>Job loss or income reduction from Eastman Chemical or other major employers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span>Credit card debt, personal loans, and payday loans</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span>Vehicle repossession for cars, trucks, and motorcycles</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span>Business debt from failed or struggling small businesses</span>
                  </li>
                </ul>
              </div>

              <Card className="p-8 bg-accent/5 border-accent/20">
                <h3 className="text-2xl font-display font-bold mb-4">Filing Bankruptcy in Kingsport</h3>
                <p className="text-muted-foreground mb-4">
                  Kingsport bankruptcy cases are filed in the U.S. Bankruptcy Court for the Eastern District of Tennessee, 
                  Greeneville Division. The 341 meeting of creditors (sometimes called the "Kingsport bankruptcy hearing") 
                  typically occurs in Greeneville, approximately 30-40 minutes from Kingsport.
                </p>
                <p className="text-muted-foreground">
                  We attend every hearing with our Kingsport clients, prepare them thoroughly for the trustee's questions, 
                  and handle all paperwork, filings, and communication with the bankruptcy court and creditors.
                </p>
              </Card>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Bankruptcy Protection for Kingsport Assets</h2>
                <p className="text-muted-foreground mb-4">
                  Tennessee bankruptcy exemptions allow Kingsport residents to protect:
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Up to $11,000 equity in your primary residence (doubled for married couples)</li>
                  <li>• Up to $6,000 equity in your vehicle</li>
                  <li>• All retirement accounts (401k, IRA, pensions)</li>
                  <li>• Personal property including furniture, clothing, and household goods</li>
                  <li>• Tools of the trade up to $4,000</li>
                </ul>
                <p className="text-muted-foreground mt-4">
                  Most Kingsport clients keep their homes, cars, and personal belongings through bankruptcy.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-display font-bold mb-6">Kingsport Bankruptcy Lawyers Ready to Help</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Don't let debt ruin your life. Call today for a free bankruptcy consultation with our Kingsport attorneys.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact">
                  <Button size="lg" variant="hero">
                    Schedule Free Consultation
                  </Button>
                </Link>
                <Link to="/bankruptcy">
                  <Button size="lg" variant="outline">
                    Learn More About Bankruptcy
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

export default KingsportBankruptcy;
