import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const JohnsonCityPersonalInjury = () => {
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
                Johnson City Personal Injury Lawyer
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Maximum compensation for accident victims in Johnson City and Washington County
              </p>
              <Link to="/contact">
                <Button size="lg" variant="hero">
                  Free Case Review
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto space-y-12">
              <div>
                <h2 className="text-4xl font-display font-bold mb-6">Johnson City Accident Attorneys</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  If you've been injured in a car accident, slip and fall, or other incident caused by someone else's negligence in 
                  Johnson City, you deserve experienced legal representation. Our personal injury attorneys have recovered millions for 
                  Johnson City and Washington County residents injured in accidents throughout the Tri-Cities.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We know Johnson City—from dangerous intersections on Roan Street and State of Franklin Road to hazardous parking lots 
                  at The Mall at Johnson City. We understand local traffic patterns, weather conditions, and the insurance companies 
                  operating in our area.
                </p>
              </div>

              <div className="bg-muted/30 p-8 rounded-lg">
                <h3 className="text-2xl font-display font-bold mb-6">Why Johnson City Injury Victims Choose Us</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Local Johnson City Office</h4>
                      <p className="text-muted-foreground">Convenient location serving Washington County clients</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">No Fees Unless We Win</h4>
                      <p className="text-muted-foreground">Contingency-based personal injury representation</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Millions Recovered</h4>
                      <p className="text-muted-foreground">Proven track record of maximizing settlements and verdicts</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Trial Ready</h4>
                      <p className="text-muted-foreground">Experienced litigators in Washington County courts</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Common Johnson City Accident Locations</h2>
                <p className="text-muted-foreground mb-4">
                  We've represented injury victims from accidents throughout Johnson City:
                </p>
                <div className="grid md:grid-cols-2 gap-4 text-muted-foreground">
                  <ul className="space-y-2">
                    <li>• I-26 and I-81 interstate accidents</li>
                    <li>• State of Franklin Road crashes</li>
                    <li>• Roan Street and West Market Street collisions</li>
                    <li>• University Parkway accidents near ETSU</li>
                    <li>• Downtown Johnson City intersections</li>
                  </ul>
                  <ul className="space-y-2">
                    <li>• Mall at Johnson City parking lot incidents</li>
                    <li>• Walmart and retail store slip and falls</li>
                    <li>• Restaurant and business premises accidents</li>
                    <li>• Gray Highway (US-11E) crashes</li>
                    <li>• Boones Creek Road accidents</li>
                  </ul>
                </div>
              </div>

              <Card className="p-8 bg-accent/5 border-accent/20">
                <h3 className="text-2xl font-display font-bold mb-4">Types of Personal Injury Cases We Handle</h3>
                <div className="grid md:grid-cols-2 gap-4 text-muted-foreground">
                  <ul className="space-y-2">
                    <li>• Car, truck, and motorcycle accidents</li>
                    <li>• Pedestrian and bicycle accidents</li>
                    <li>• Slip and fall / premises liability</li>
                    <li>• Workplace injuries and third-party claims</li>
                  </ul>
                  <ul className="space-y-2">
                    <li>• Wrongful death claims</li>
                    <li>• Dog bites and animal attacks</li>
                    <li>• Nursing home abuse and neglect</li>
                    <li>• Defective products and dangerous drugs</li>
                  </ul>
                </div>
              </Card>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Medical Treatment in Johnson City</h2>
                <p className="text-muted-foreground mb-4">
                  We work with all major Johnson City medical providers to document your injuries:
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Johnson City Medical Center Emergency Department</li>
                  <li>• Ballad Health urgent care facilities</li>
                  <li>• ETSU Physicians & Associates</li>
                  <li>• Local orthopedic surgeons and spine specialists</li>
                  <li>• Physical therapy and rehabilitation centers</li>
                  <li>• Pain management and chiropractic clinics</li>
                </ul>
                <p className="text-muted-foreground mt-4">
                  Getting proper medical treatment immediately after your accident is crucial for both your health and your claim. 
                  We can help arrange treatment on a lien basis if you don't have health insurance.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Johnson City Insurance Companies</h2>
                <p className="text-muted-foreground">
                  Johnson City accident claims involve major insurance companies like State Farm, GEICO, Progressive, Allstate, 
                  Nationwide, and Farm Bureau. These insurers have teams of adjusters and lawyers working to minimize your payout. 
                  Don't negotiate with them alone—let our experienced Johnson City personal injury attorneys handle all communication 
                  and fight for the maximum compensation you deserve.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-display font-bold mb-6">Injured in Johnson City? We Can Help.</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Don't settle for less. Call our Johnson City injury lawyers today for a free case evaluation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact">
                  <Button size="lg" variant="hero">
                    Get Your Free Consultation
                  </Button>
                </Link>
                <Link to="/personal-injury">
                  <Button size="lg" variant="outline">
                    Learn About Injury Claims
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

export default JohnsonCityPersonalInjury;
