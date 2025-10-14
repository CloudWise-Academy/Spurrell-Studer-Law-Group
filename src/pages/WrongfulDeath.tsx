import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const WrongfulDeath = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Wrongful Death Claims
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Compassionate representation for families who have lost loved ones due to negligence
              </p>
              <Link to="/contact">
                <Button size="lg" variant="hero">
                  Speak with an Attorney
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto space-y-12">
              <div>
                <h2 className="text-4xl font-display font-bold mb-6">Seeking Justice for Your Loss</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  No amount of money can replace a loved one lost due to someone else's negligence or wrongful conduct. However, 
                  Tennessee's wrongful death statute provides a legal path to hold responsible parties accountable and recover 
                  compensation for your family's devastating losses.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our compassionate wrongful death attorneys understand the emotional and financial toll of losing a family member. 
                  We handle the legal complexities while you focus on grieving and healing. Serving families throughout Johnson City, 
                  Bristol, Kingsport, and the Tri-Cities region with dignity, empathy, and aggressive advocacy.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">What Is a Wrongful Death Claim?</h2>
                <p className="text-muted-foreground mb-4">
                  Under Tennessee law, wrongful death occurs when a person dies due to the wrongful act, fault, or negligence 
                  of another person or entity. Common causes include:
                </p>
                <div className="grid md:grid-cols-2 gap-4 text-muted-foreground">
                  <ul className="space-y-2">
                    <li>• Fatal car, truck, or motorcycle accidents</li>
                    <li>• Medical malpractice and surgical errors</li>
                    <li>• Workplace accidents and construction deaths</li>
                    <li>• Defective products and dangerous drugs</li>
                    <li>• Nursing home abuse and neglect</li>
                  </ul>
                  <ul className="space-y-2">
                    <li>• Pedestrian and bicycle accidents</li>
                    <li>• Premises liability (slip/fall, drowning)</li>
                    <li>• Criminal acts (assault, homicide)</li>
                    <li>• Drunk driving accidents</li>
                    <li>• Dangerous conditions on property</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Who Can File a Wrongful Death Lawsuit?</h2>
                <p className="text-muted-foreground mb-4">
                  In Tennessee, only the deceased person's estate representative (executor or personal representative) can file a 
                  wrongful death lawsuit. However, the damages recovered benefit the deceased's surviving spouse, children, parents, 
                  and other statutory beneficiaries.
                </p>
                <p className="text-muted-foreground">
                  If no estate representative has been appointed, we can assist with opening an estate specifically to pursue 
                  wrongful death claims. Time is critical—Tennessee's statute of limitations requires filing within one year 
                  of the death.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Damages in Wrongful Death Cases</h2>
                <p className="text-muted-foreground mb-4">
                  Wrongful death damages compensate the estate and surviving family members for:
                </p>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold mb-1">Economic Damages</h4>
                    <ul className="text-muted-foreground space-y-1 ml-4">
                      <li>• Medical expenses before death</li>
                      <li>• Funeral and burial costs</li>
                      <li>• Lost income and future earnings the deceased would have provided</li>
                      <li>• Loss of benefits (health insurance, retirement, etc.)</li>
                      <li>• Value of household services the deceased provided</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Non-Economic Damages</h4>
                    <ul className="text-muted-foreground space-y-1 ml-4">
                      <li>• Loss of love, companionship, and consortium</li>
                      <li>• Loss of guidance, care, and protection</li>
                      <li>• Mental anguish and emotional suffering</li>
                      <li>• Pain and suffering experienced before death</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Punitive Damages</h4>
                    <p className="text-muted-foreground ml-4">
                      In cases involving intentional, reckless, or grossly negligent conduct, Tennessee law allows punitive damages 
                      to punish the wrongdoer and deter similar conduct.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">How We Help Wrongful Death Families</h2>
                <div className="space-y-3 text-muted-foreground">
                  <p>
                    <strong>Thorough Investigation:</strong> We conduct comprehensive investigations, working with accident reconstruction 
                    experts, medical professionals, and other specialists to build the strongest case.
                  </p>
                  <p>
                    <strong>Compassionate Guidance:</strong> We handle all legal complexities with empathy, keeping your family informed 
                    while shielding you from added stress during an already difficult time.
                  </p>
                  <p>
                    <strong>Aggressive Advocacy:</strong> Insurance companies and defendants try to minimize payouts. We fight relentlessly 
                    to ensure your family receives full compensation.
                  </p>
                  <p>
                    <strong>No Fees Unless We Win:</strong> Wrongful death cases are handled on contingency—you pay nothing upfront. 
                    We only collect fees if we recover compensation for your family.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-display font-bold mb-6">We're Here for Your Family</h2>
              <p className="text-xl text-muted-foreground mb-8">
                If you've lost a loved one due to someone else's negligence, we can help. Contact us for a compassionate, 
                confidential consultation.
              </p>
              <Link to="/contact">
                <Button size="lg" variant="hero">
                  Speak with a Wrongful Death Attorney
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

export default WrongfulDeath;
