import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const KingsportPersonalInjury = () => {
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
                Kingsport Personal Injury Lawyer
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Maximum compensation for Kingsport accident victims and Sullivan County families
              </p>
              <Link to="/contact">
                <Button size="lg" variant="hero">
                  Free Case Review
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Our Commitment */}
        <section className="py-12 bg-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-display font-bold mb-6 text-center">Our Commitment to Kingsport Clients</h2>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <p className="font-semibold text-accent mb-1">Fast Response</p>
                  <p className="text-sm text-muted-foreground">&lt; 1 hour during business hours</p>
                </div>
                <div>
                  <p className="font-semibold text-accent mb-1">Regular Updates</p>
                  <p className="text-sm text-muted-foreground">You'll always know your case status</p>
                </div>
                <div>
                  <p className="font-semibold text-accent mb-1">Honest Advice</p>
                  <p className="text-sm text-muted-foreground">Realistic expectations from day one</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto space-y-12">
              <div>
                <h2 className="text-4xl font-display font-bold mb-6">Kingsport Accident Attorneys</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  When Kingsport residents are injured in accidents caused by negligence, they need aggressive legal representation 
                  that fights for every dollar of compensation. Our personal injury lawyers have served the Model City and Sullivan 
                  County for over 15 years, recovering millions for car accident victims, slip and fall claimants, and families who've 
                  lost loved ones to wrongful death.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We know Kingsport—from dangerous intersections on Fort Henry Drive and Stone Drive to accident-prone areas near 
                  Eastman Chemical and along I-26. Our local knowledge, combined with aggressive advocacy, helps us maximize results 
                  for Kingsport injury victims.
                </p>
              </div>

              <div className="bg-muted/30 p-8 rounded-lg">
                <h3 className="text-2xl font-display font-bold mb-6">Why Kingsport Injury Victims Choose Us</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Kingsport-Based Firm</h4>
                      <p className="text-muted-foreground">15+ years serving the Model City community</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">No Win, No Fee</h4>
                      <p className="text-muted-foreground">Contingency-based injury representation</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Millions Recovered</h4>
                      <p className="text-muted-foreground">Proven track record in Kingsport and Sullivan County</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Trial Experience</h4>
                      <p className="text-muted-foreground">Ready to fight in Sullivan County courts</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Common Kingsport Accident Locations</h2>
                <p className="text-muted-foreground mb-4">
                  We've represented injury victims from accidents throughout Kingsport:
                </p>
                <div className="grid md:grid-cols-2 gap-4 text-muted-foreground">
                  <ul className="space-y-2">
                    <li>• I-26 and I-81 interstate crashes</li>
                    <li>• Stone Drive and Fort Henry Drive collisions</li>
                    <li>• Eastman Road accidents</li>
                    <li>• Memorial Boulevard incidents</li>
                    <li>• Bloomingdale area accidents</li>
                  </ul>
                  <ul className="space-y-2">
                    <li>• Colonial Heights neighborhood crashes</li>
                    <li>• Fort Henry Mall parking lot accidents</li>
                    <li>• Walmart and retail store slip and falls</li>
                    <li>• Restaurant and business premises injuries</li>
                    <li>• Lynn Garden Drive collisions</li>
                  </ul>
                </div>
              </div>

              <Card className="p-8 bg-accent/5 border-accent/20">
                <h3 className="text-2xl font-display font-bold mb-4">Kingsport Personal Injury Cases We Handle</h3>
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
                    <li>• Defective products and toxic exposure</li>
                  </ul>
                </div>
              </Card>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Medical Treatment in Kingsport</h2>
                <p className="text-muted-foreground mb-4">
                  Documenting your injuries with proper medical care is essential. We work with:
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Holston Valley Medical Center Emergency Department</li>
                  <li>• Ballad Health urgent care facilities</li>
                  <li>• Kingsport orthopedic surgeons and spine specialists</li>
                  <li>• Physical therapy and rehabilitation centers</li>
                  <li>• Pain management clinics throughout Sullivan County</li>
                  <li>• Chiropractors and specialists</li>
                </ul>
                <p className="text-muted-foreground mt-4">
                  If you don't have health insurance, we can arrange medical treatment on a lien basis—meaning you don't pay until 
                  your case is resolved. Don't delay treatment due to financial concerns.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Kingsport Insurance Companies</h2>
                <p className="text-muted-foreground">
                  Kingsport accident claims typically involve major insurance carriers: State Farm, GEICO, Progressive, Farm Bureau, 
                  Allstate, Nationwide, and others. These companies employ teams of adjusters and defense lawyers whose job is to 
                  minimize payouts. They'll use recorded statements, medical records, and settlement pressure tactics to undervalue 
                  your claim. Don't face them alone—our Kingsport personal injury attorneys know their tactics and fight back aggressively.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Sullivan County Personal Injury Law</h2>
                <p className="text-muted-foreground">
                  Tennessee law gives you <strong>one year</strong> from the date of injury to file a personal injury lawsuit. Missing 
                  this deadline means losing your right to compensation forever. Tennessee follows modified comparative fault—you can 
                  still recover damages even if you're partially at fault for the accident (unless you're 50% or more responsible). 
                  We'll investigate your Kingsport accident thoroughly, preserve evidence, and file suit before the statute of limitations expires.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-display font-bold mb-6">Injured in Kingsport? We Fight for You.</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Get maximum compensation for your injuries. Call our Kingsport personal injury lawyers today.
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

export default KingsportPersonalInjury;
