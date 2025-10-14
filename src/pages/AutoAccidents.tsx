import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";

const AutoAccidents = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Auto Accident Attorneys
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Maximum compensation for car accident victims in Johnson City, Bristol, and Kingsport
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
            <div className="max-w-4xl mx-auto">
              <div className="bg-destructive/10 border-l-4 border-destructive p-6 rounded-r-lg mb-12 flex gap-4">
                <AlertCircle className="h-6 w-6 text-destructive shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2">Time-Sensitive: Tennessee's Statute of Limitations</h3>
                  <p className="text-muted-foreground">
                    You have only <strong>ONE YEAR</strong> from the date of your accident to file a lawsuit in Tennessee. 
                    Don't wait—evidence disappears and witnesses' memories fade. Contact us immediately.
                  </p>
                </div>
              </div>

              <h2 className="text-4xl font-display font-bold mb-6">Experienced Car Accident Representation</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Car accidents cause devastating injuries, mounting medical bills, lost wages, and lasting pain. Insurance companies 
                prioritize profits over your recovery—offering lowball settlements before you know the full extent of your injuries.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our aggressive auto accident attorneys fight for every dollar you deserve. We handle all types of crashes throughout 
                the Tri-Cities region: rear-end collisions, T-bone accidents, head-on crashes, multi-vehicle pileups, drunk driving 
                accidents, distracted driving, and hit-and-runs.
              </p>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-display font-bold mb-8">What to Do After a Car Accident</h2>
              <div className="space-y-6">
                <div className="bg-card border rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-3">1. Ensure Safety & Call 911</h3>
                  <p className="text-muted-foreground">
                    Check for injuries. Move to a safe location if possible. Call police even for "minor" accidents—official reports 
                    are crucial evidence.
                  </p>
                </div>
                <div className="bg-card border rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-3">2. Seek Medical Attention Immediately</h3>
                  <p className="text-muted-foreground">
                    Some injuries (whiplash, internal bleeding, concussions) don't show symptoms immediately. Get evaluated at an ER 
                    or urgent care. Delayed treatment hurts your case and your health.
                  </p>
                </div>
                <div className="bg-card border rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-3">3. Document Everything</h3>
                  <p className="text-muted-foreground">
                    Take photos of vehicle damage, road conditions, injuries, and the accident scene. Get contact information from 
                    witnesses and other drivers. Keep all medical records and bills.
                  </p>
                </div>
                <div className="bg-card border rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-3">4. Don't Talk to Insurance Companies</h3>
                  <p className="text-muted-foreground">
                    Report the accident to your insurer, but don't give recorded statements or accept settlements without legal advice. 
                    Insurance adjusters use your words against you. Let us handle all communication.
                  </p>
                </div>
                <div className="bg-card border rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-3">5. Contact Our Attorneys Immediately</h3>
                  <p className="text-muted-foreground">
                    The sooner we investigate, the stronger your case. We preserve evidence, interview witnesses, and protect your rights 
                    while you focus on recovery. Consultations are always free.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-display font-bold mb-6">Damages We Recover</h2>
              <p className="text-lg text-muted-foreground mb-6">
                We fight for full compensation including:
              </p>
              <div className="grid md:grid-cols-2 gap-4 text-muted-foreground">
                <div>
                  <h4 className="font-semibold mb-2">Economic Damages</h4>
                  <ul className="space-y-2">
                    <li>• Past and future medical expenses</li>
                    <li>• Lost wages and earning capacity</li>
                    <li>• Property damage and vehicle repair/replacement</li>
                    <li>• Rehabilitation and therapy costs</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Non-Economic Damages</h4>
                  <ul className="space-y-2">
                    <li>• Pain and suffering</li>
                    <li>• Emotional distress and mental anguish</li>
                    <li>• Loss of enjoyment of life</li>
                    <li>• Permanent disability or disfigurement</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-display font-bold mb-6">No Fees Unless We Win</h2>
              <p className="text-xl text-muted-foreground mb-8">
                We work on contingency—you pay nothing upfront. We only get paid if we recover compensation for you.
              </p>
              <Link to="/contact">
                <Button size="lg" variant="hero">
                  Get Your Free Consultation
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AutoAccidents;
