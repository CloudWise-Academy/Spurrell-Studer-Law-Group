import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const JohnsonCityBankruptcy = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent mb-6">
                <MapPin className="h-4 w-4" />
                <span className="font-semibold">Johnson City, TN</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Bankruptcy Attorney in Johnson City
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Local bankruptcy experts helping Johnson City residents find financial freedom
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
                <h2 className="text-4xl font-display font-bold mb-6">Bankruptcy Relief for Johnson City Families</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  If you're a Johnson City resident struggling with overwhelming debt, foreclosure, or constant creditor harassment, 
                  bankruptcy may provide the fresh start you need. Our bankruptcy attorneys have served the Johnson City community 
                  for over 15 years, helping hundreds of local families eliminate debt and rebuild their financial futures.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We understand the unique financial challenges facing Johnson City residents—from medical bills at Johnson City 
                  Medical Center to job losses in local industries. Our office is conveniently located in downtown Johnson City, 
                  and we handle all bankruptcy filings in the U.S. Bankruptcy Court for the Eastern District of Tennessee.
                </p>
              </div>

              <div className="bg-muted/30 p-8 rounded-lg">
                <h3 className="text-2xl font-display font-bold mb-6">Why Choose Us for Johnson City Bankruptcy?</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Local Court Experience</h4>
                      <p className="text-muted-foreground">We regularly file in the Greeneville Division of the Eastern District bankruptcy court</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Community Roots</h4>
                      <p className="text-muted-foreground">Over 15 years serving Johnson City, Gray, and Washington County residents</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Stop Foreclosure</h4>
                      <p className="text-muted-foreground">Protect your Johnson City home from foreclosure with Chapter 13 bankruptcy</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Affordable Rates</h4>
                      <p className="text-muted-foreground">Payment plans available for Johnson City clients</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Common Bankruptcy Issues in Johnson City</h2>
                <p className="text-muted-foreground mb-4">
                  Johnson City residents file bankruptcy for many reasons:
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span>Medical debt from Johnson City Medical Center or Ballad Health facilities</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span>Job loss or reduced income affecting East Tennessee families</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span>Foreclosure threats on homes in Gray, Jonesborough, or downtown Johnson City</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span>Credit card debt and personal loans with high interest</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span>Vehicle repossession threats for cars, trucks, and motorcycles</span>
                  </li>
                </ul>
              </div>

              <Card className="p-8 bg-accent/5 border-accent/20">
                <h3 className="text-2xl font-display font-bold mb-4">Filing Bankruptcy in Johnson City</h3>
                <p className="text-muted-foreground mb-4">
                  Johnson City bankruptcy cases are filed in the U.S. Bankruptcy Court, Eastern District of Tennessee, 
                  Greeneville Division. The 341 meeting of creditors typically occurs in Greeneville, about 30 minutes from 
                  Johnson City. We attend every hearing with you and handle all court filings and communication.
                </p>
                <p className="text-muted-foreground">
                  Tennessee bankruptcy exemptions protect equity in your home, car, retirement accounts, and personal property. 
                  Most Johnson City clients keep all or nearly all of their possessions through bankruptcy.
                </p>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-display font-bold mb-6">Johnson City Bankruptcy Lawyers Ready to Help</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Don't let debt control your life. Call our Johnson City office today for a free bankruptcy consultation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact">
                  <Button size="lg" variant="hero">
                    Schedule Free Consultation
                  </Button>
                </Link>
                <Link to="/bankruptcy">
                  <Button size="lg" variant="outline">
                    Learn About Bankruptcy Options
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

export default JohnsonCityBankruptcy;
