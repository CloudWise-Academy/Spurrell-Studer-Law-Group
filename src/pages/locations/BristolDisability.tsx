import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const BristolDisability = () => {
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
                Bristol Disability Lawyer
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Experienced SSDI attorneys serving Bristol TN/VA and Sullivan County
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
                <h2 className="text-4xl font-display font-bold mb-6">Bristol Social Security Disability Attorneys</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  Bristol residents unable to work due to disability face a challenging and often confusing process when applying for 
                  Social Security Disability benefits. Our experienced disability lawyers serve both Bristol, Tennessee and Bristol, 
                  Virginia residents, fighting denials and winning benefits at every stage of the SSDI process.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We understand the Bristol community and the economic realities facing disabled workers. Whether you worked at Bristol 
                  Compressors, Bristol Regional Medical Center, or another local employer, we'll build the strongest possible case for 
                  your disability benefits.
                </p>
              </div>

              <div className="bg-muted/30 p-8 rounded-lg">
                <h3 className="text-2xl font-display font-bold mb-6">Why Bristol Disability Claimants Trust Us</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Bristol-Area Expertise</h4>
                      <p className="text-muted-foreground">Serving Bristol TN/VA for 15+ years</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Local Hearing Experience</h4>
                      <p className="text-muted-foreground">Regular appearances at Kingsport and Abingdon ODAR offices</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">No Upfront Costs</h4>
                      <p className="text-muted-foreground">We only get paid if you win your case</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Appeal All Denials</h4>
                      <p className="text-muted-foreground">From reconsideration through federal court</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Common Disabling Conditions in Bristol</h2>
                <div className="grid md:grid-cols-2 gap-4 text-muted-foreground">
                  <ul className="space-y-2">
                    <li>• Back injuries and degenerative disc disease</li>
                    <li>• Mental health conditions (depression, anxiety, PTSD)</li>
                    <li>• Heart disease and cardiac conditions</li>
                    <li>• Diabetes and diabetic neuropathy</li>
                    <li>• Arthritis and orthopedic disorders</li>
                    <li>• Cancer and chemotherapy effects</li>
                  </ul>
                  <ul className="space-y-2">
                    <li>• COPD and chronic lung disease</li>
                    <li>• Neurological disorders (MS, seizures)</li>
                    <li>• Chronic pain syndromes</li>
                    <li>• Bipolar disorder and severe mental illness</li>
                    <li>• Kidney failure and dialysis</li>
                    <li>• Stroke and traumatic brain injury</li>
                  </ul>
                </div>
              </div>

              <Card className="p-8 bg-accent/5 border-accent/20">
                <h3 className="text-2xl font-display font-bold mb-4">Bristol SSDI Hearing Locations</h3>
                <p className="text-muted-foreground mb-4">
                  <strong>Bristol, Tennessee residents:</strong> Disability hearings are typically held at the Office of Disability 
                  Adjudication and Review (ODAR) in Kingsport, TN, approximately 20 minutes from Bristol.
                </p>
                <p className="text-muted-foreground mb-4">
                  <strong>Bristol, Virginia residents:</strong> Hearings may be scheduled at the ODAR office in Abingdon, VA, 
                  approximately 45 minutes from Bristol.
                </p>
                <p className="text-muted-foreground">
                  Regardless of which hearing office is assigned, we prepare you thoroughly, attend the hearing with you, and present 
                  compelling evidence to win your case.
                </p>
              </Card>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Medical Evidence from Bristol Providers</h2>
                <p className="text-muted-foreground mb-4">
                  We work with all major Bristol healthcare providers to obtain complete medical records:
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Bristol Regional Medical Center and Ballad Health</li>
                  <li>• Local orthopedic surgeons and pain management specialists</li>
                  <li>• Mental health providers and Frontier Health</li>
                  <li>• Primary care physicians throughout Sullivan County</li>
                  <li>• Physical therapy and rehabilitation centers</li>
                  <li>• Cardiologists, neurologists, and other specialists</li>
                </ul>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Bristol SSDI Denial Rate</h2>
                <p className="text-muted-foreground">
                  Like all Social Security offices, Bristol-area disability claims face high initial denial rates—often exceeding 70%. 
                  This doesn't mean you're not disabled. It means you need experienced legal representation to present your case properly. 
                  Our success rate at the hearing level is significantly higher than the national average because we know what judges need 
                  to see and how to present it effectively.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-display font-bold mb-6">Bristol Disability Lawyers Ready to Fight</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Don't accept a denial. Call our Bristol disability attorneys today for a free case review.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact">
                  <Button size="lg" variant="hero">
                    Schedule Free Consultation
                  </Button>
                </Link>
                <Link to="/disability">
                  <Button size="lg" variant="outline">
                    Learn About Disability Benefits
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

export default BristolDisability;
