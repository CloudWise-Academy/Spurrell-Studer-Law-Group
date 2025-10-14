import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const WorkplaceInjuries = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Workplace Injuries
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Fighting for injured workers throughout the Tri-Cities region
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
                <h2 className="text-4xl font-display font-bold mb-6">On-the-Job Injury Claims</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  Workplace injuries happen every day—from construction accidents and equipment malfunctions to repetitive stress 
                  injuries and exposure to toxic substances. When you're hurt on the job, you may be entitled to workers' compensation 
                  benefits or, in some cases, a personal injury lawsuit against third parties.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our experienced workplace injury attorneys represent injured workers in Johnson City, Bristol, Kingsport, and 
                  throughout Tennessee. We navigate the complex workers' compensation system and identify all potential sources 
                  of compensation for your injuries.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Workers' Compensation vs. Personal Injury Claims</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-muted/30 border rounded-lg p-6">
                    <h3 className="text-xl font-semibold mb-4">Workers' Compensation</h3>
                    <p className="text-muted-foreground mb-4">
                      Tennessee's workers' comp system provides benefits regardless of fault when injured at work.
                    </p>
                    <p className="text-muted-foreground font-semibold mb-2">Covers:</p>
                    <ul className="space-y-1 text-muted-foreground text-sm">
                      <li>• Medical expenses</li>
                      <li>• Temporary disability benefits</li>
                      <li>• Permanent disability benefits</li>
                      <li>• Vocational rehabilitation</li>
                    </ul>
                  </div>

                  <div className="bg-muted/30 border rounded-lg p-6">
                    <h3 className="text-xl font-semibold mb-4">Third-Party Personal Injury</h3>
                    <p className="text-muted-foreground mb-4">
                      When someone other than your employer caused your injury, you can sue them directly.
                    </p>
                    <p className="text-muted-foreground font-semibold mb-2">Examples:</p>
                    <ul className="space-y-1 text-muted-foreground text-sm">
                      <li>• Defective equipment manufacturers</li>
                      <li>• Negligent contractors/subcontractors</li>
                      <li>• Property owners (for premises liability)</li>
                      <li>• Drivers (for vehicle accidents)</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Common Workplace Injuries</h2>
                <div className="grid md:grid-cols-2 gap-4 text-muted-foreground">
                  <ul className="space-y-2">
                    <li>• Falls from heights (scaffolding, ladders, roofs)</li>
                    <li>• Struck by falling objects</li>
                    <li>• Machinery and equipment accidents</li>
                    <li>• Forklift and vehicle accidents</li>
                    <li>• Electrocution and burns</li>
                    <li>• Repetitive stress injuries (carpal tunnel, etc.)</li>
                  </ul>
                  <ul className="space-y-2">
                    <li>• Back and neck injuries from lifting</li>
                    <li>• Construction site accidents</li>
                    <li>• Exposure to toxic chemicals</li>
                    <li>• Warehouse and factory accidents</li>
                    <li>• Transportation and delivery accidents</li>
                    <li>• Occupational diseases</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">What to Do After a Workplace Injury</h2>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent font-bold shrink-0">1</div>
                    <div>
                      <h4 className="font-semibold mb-1">Report the Injury Immediately</h4>
                      <p className="text-muted-foreground">Notify your supervisor or employer right away—even for seemingly minor injuries. Tennessee requires reporting within 15 days.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent font-bold shrink-0">2</div>
                    <div>
                      <h4 className="font-semibold mb-1">Seek Medical Treatment</h4>
                      <p className="text-muted-foreground">Get evaluated by a doctor. Your employer may designate approved healthcare providers for workers' comp cases.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent font-bold shrink-0">3</div>
                    <div>
                      <h4 className="font-semibold mb-1">Document Everything</h4>
                      <p className="text-muted-foreground">Keep records of your injury, medical treatment, missed work days, and all communications with your employer and insurance company.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent font-bold shrink-0">4</div>
                    <div>
                      <h4 className="font-semibold mb-1">Contact an Attorney</h4>
                      <p className="text-muted-foreground">Don't navigate the workers' comp system alone. Insurance companies minimize payouts—we maximize your benefits.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-display font-bold mb-6">Injured at Work?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Get the benefits and compensation you deserve. We fight for injured workers every day.
              </p>
              <Link to="/contact">
                <Button size="lg" variant="hero">
                  Schedule Your Free Consultation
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

export default WorkplaceInjuries;
