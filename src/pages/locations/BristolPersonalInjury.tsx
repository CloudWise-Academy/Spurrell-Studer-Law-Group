import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const BristolPersonalInjury = () => {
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
                Bristol Personal Injury Lawyer
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Fighting for accident victims in Bristol TN/VA and Sullivan County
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
                <h2 className="text-4xl font-display font-bold mb-6">Bristol Accident Attorneys</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  Bristol residents injured in accidents deserve aggressive legal representation that fights for maximum compensation. 
                  Our personal injury lawyers serve both Bristol, Tennessee and Bristol, Virginia, handling car accidents, slip and falls, 
                  workplace injuries, and wrongful death claims throughout the twin cities and Sullivan County.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We know Bristol's unique geography—State Street dividing Tennessee and Virginia, the Bristol Motor Speedway area, 
                  Volunteer Parkway, and other high-traffic zones where accidents frequently occur. Our local knowledge helps us build 
                  stronger cases for Bristol injury victims.
                </p>
              </div>

              <div className="bg-muted/30 p-8 rounded-lg">
                <h3 className="text-2xl font-display font-bold mb-6">Why Bristol Accident Victims Choose Us</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Bristol TN/VA Experience</h4>
                      <p className="text-muted-foreground">Handle cases in both Tennessee and Virginia courts</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Contingency Fee Basis</h4>
                      <p className="text-muted-foreground">No upfront costs—we get paid when you win</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Proven Results</h4>
                      <p className="text-muted-foreground">Millions recovered for Bristol-area clients</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Trial Lawyers</h4>
                      <p className="text-muted-foreground">Ready to litigate in Sullivan County courts</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Common Bristol Accident Locations</h2>
                <div className="grid md:grid-cols-2 gap-4 text-muted-foreground">
                  <ul className="space-y-2">
                    <li>• I-81 interstate accidents</li>
                    <li>• State Street crashes (TN/VA border)</li>
                    <li>• Volunteer Parkway collisions</li>
                    <li>• Bristol Motor Speedway area accidents</li>
                    <li>• US-11W (Lee Highway) incidents</li>
                  </ul>
                  <ul className="space-y-2">
                    <li>• The Pinnacle shopping center accidents</li>
                    <li>• Bristol Compressors area crashes</li>
                    <li>• Walmart and retail parking lots</li>
                    <li>• Restaurant and business premises</li>
                    <li>• Bluff City Highway accidents</li>
                  </ul>
                </div>
              </div>

              <Card className="p-8 bg-accent/5 border-accent/20">
                <h3 className="text-2xl font-display font-bold mb-4">Bristol Personal Injury Cases</h3>
                <div className="grid md:grid-cols-2 gap-4 text-muted-foreground">
                  <ul className="space-y-2">
                    <li>• Auto, truck, and motorcycle accidents</li>
                    <li>• Pedestrian and bicycle accidents</li>
                    <li>• Slip and fall / premises liability</li>
                    <li>• Workplace injuries (third-party claims)</li>
                  </ul>
                  <ul className="space-y-2">
                    <li>• Wrongful death claims</li>
                    <li>• Dog bites and animal attacks</li>
                    <li>• Nursing home negligence</li>
                    <li>• Product liability cases</li>
                  </ul>
                </div>
              </Card>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Medical Treatment in Bristol</h2>
                <p className="text-muted-foreground mb-4">
                  Proper medical documentation is crucial for your injury claim. We work with:
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Bristol Regional Medical Center Emergency Department</li>
                  <li>• Ballad Health urgent care and medical offices</li>
                  <li>• Local orthopedic surgeons and spine specialists</li>
                  <li>• Physical therapy and rehabilitation centers</li>
                  <li>• Pain management and chiropractic clinics</li>
                  <li>• Specialists in Sullivan County and beyond</li>
                </ul>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Bristol TN vs. VA Injury Law</h2>
                <p className="text-muted-foreground mb-4">
                  <strong>Bristol, Tennessee:</strong> One-year statute of limitations for personal injury claims. Tennessee follows 
                  modified comparative fault—you can recover damages even if partially at fault (unless you're 50% or more responsible).
                </p>
                <p className="text-muted-foreground">
                  <strong>Bristol, Virginia:</strong> Two-year statute of limitations. Virginia follows contributory negligence—if 
                  you're even 1% at fault, you cannot recover. This harsh rule makes legal representation even more critical for 
                  Virginia residents.
                </p>
                <p className="text-muted-foreground mt-4">
                  Whether you live on the Tennessee or Virginia side of State Street, we know the applicable law and fight aggressively 
                  to maximize your recovery.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-display font-bold mb-6">Injured in Bristol? Call Today.</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Don't let insurance companies take advantage of you. Get experienced Bristol injury lawyers on your side.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact">
                  <Button size="lg" variant="hero">
                    Schedule Free Consultation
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

export default BristolPersonalInjury;
