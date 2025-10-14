import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const SlipAndFall = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Slip & Fall / Premises Liability
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Hold property owners accountable for dangerous conditions that cause injuries
              </p>
              <Link to="/contact">
                <Button size="lg" variant="hero">
                  Free Case Evaluation
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto space-y-12">
              <div>
                <h2 className="text-4xl font-display font-bold mb-6">Premises Liability Law in Tennessee</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  Property owners have a legal duty to maintain safe conditions for visitors. When they fail to fix hazards 
                  or warn visitors of dangers, they can be held liable for resulting injuries.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Slip and fall accidents cause serious injuries including broken bones, traumatic brain injuries, spinal cord 
                  damage, and hip fractures—especially devastating for elderly victims. Our experienced premises liability attorneys 
                  prove negligence and recover maximum compensation for your injuries.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Common Premises Liability Claims</h2>
                <div className="grid md:grid-cols-2 gap-4 text-muted-foreground">
                  <ul className="space-y-2">
                    <li>• Slip and fall on wet or slippery floors</li>
                    <li>• Trip and fall on uneven surfaces or debris</li>
                    <li>• Inadequate lighting causing falls</li>
                    <li>• Broken or missing handrails on stairs</li>
                    <li>• Defective or poorly maintained stairs</li>
                    <li>• Falling merchandise or objects</li>
                  </ul>
                  <ul className="space-y-2">
                    <li>• Snow and ice injuries (parking lots, sidewalks)</li>
                    <li>• Swimming pool accidents</li>
                    <li>• Dog bites and animal attacks</li>
                    <li>• Inadequate security leading to assault</li>
                    <li>• Toxic fumes or chemical exposure</li>
                    <li>• Elevator and escalator accidents</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Proving a Premises Liability Case</h2>
                <p className="text-muted-foreground mb-4">
                  To win your case, we must prove:
                </p>
                <div className="space-y-3 text-muted-foreground">
                  <div className="flex gap-3">
                    <span className="font-semibold text-accent">1.</span>
                    <p><strong>Dangerous Condition:</strong> A hazardous condition existed on the property (wet floor, broken step, poor lighting, etc.)</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="font-semibold text-accent">2.</span>
                    <p><strong>Owner's Knowledge:</strong> The property owner knew or should have known about the dangerous condition</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="font-semibold text-accent">3.</span>
                    <p><strong>Failure to Act:</strong> The owner failed to fix the hazard or adequately warn visitors</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="font-semibold text-accent">4.</span>
                    <p><strong>Causation:</strong> The dangerous condition directly caused your injuries</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="font-semibold text-accent">5.</span>
                    <p><strong>Damages:</strong> You suffered actual injuries, medical expenses, lost wages, or other losses</p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Types of Properties We Handle</h2>
                <p className="text-muted-foreground mb-4">
                  Premises liability cases can occur on any property:
                </p>
                <div className="grid md:grid-cols-2 gap-3 text-muted-foreground">
                  <ul className="space-y-2">
                    <li>• Retail stores and grocery stores</li>
                    <li>• Restaurants and bars</li>
                    <li>• Shopping malls and parking lots</li>
                    <li>• Hotels and motels</li>
                    <li>• Apartment complexes</li>
                  </ul>
                  <ul className="space-y-2">
                    <li>• Office buildings</li>
                    <li>• Hospitals and medical facilities</li>
                    <li>• Schools and daycares</li>
                    <li>• Construction sites</li>
                    <li>• Private homes</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-display font-bold mb-8 text-center">What to Do After a Slip & Fall</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-card border rounded-lg p-6">
                  <h3 className="font-semibold mb-3">1. Report the Accident Immediately</h3>
                  <p className="text-muted-foreground">
                    Notify the property owner, manager, or staff. Insist on completing an incident report and get a copy.
                  </p>
                </div>
                <div className="bg-card border rounded-lg p-6">
                  <h3 className="font-semibold mb-3">2. Document the Scene</h3>
                  <p className="text-muted-foreground">
                    Take photos of the hazard that caused your fall, your injuries, and the surrounding area. Get witness contact information.
                  </p>
                </div>
                <div className="bg-card border rounded-lg p-6">
                  <h3 className="font-semibold mb-3">3. Seek Medical Treatment</h3>
                  <p className="text-muted-foreground">
                    Get examined immediately, even if injuries seem minor. Some injuries worsen over time. Medical records link your injuries to the fall.
                  </p>
                </div>
                <div className="bg-card border rounded-lg p-6">
                  <h3 className="font-semibold mb-3">4. Contact Our Attorneys</h3>
                  <p className="text-muted-foreground">
                    Property owners have teams of lawyers and insurance adjusters. Level the playing field—call us for a free consultation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-display font-bold mb-6">Injured on Someone Else's Property?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                You may be entitled to compensation. Don't let property owners shift blame to you.
              </p>
              <Link to="/contact">
                <Button size="lg" variant="hero">
                  Get Your Free Case Review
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

export default SlipAndFall;
