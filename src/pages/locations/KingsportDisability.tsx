import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const KingsportDisability = () => {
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
                Kingsport Disability Lawyer
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Trusted SSDI representation for Kingsport and Sullivan County residents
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
                <h2 className="text-4xl font-display font-bold mb-6">Kingsport Social Security Disability Attorneys</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  When Kingsport residents can no longer work due to disability, Social Security Disability Insurance (SSDI) provides 
                  crucial income support. Unfortunately, most initial applications are denied. Our experienced Kingsport disability lawyers 
                  fight these denials and win benefits for disabled workers throughout Sullivan County and the Model City.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  With 15+ years serving the Kingsport community, we understand the challenges facing disabled workers from Eastman 
                  Chemical, Holston Valley Medical Center, and other major employers. We know the local ODAR judges, the medical providers, 
                  and what it takes to win disability cases in Kingsport.
                </p>
              </div>

              <div className="bg-muted/30 p-8 rounded-lg">
                <h3 className="text-2xl font-display font-bold mb-6">Why Kingsport Residents Choose Our Firm</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Kingsport ODAR Experience</h4>
                      <p className="text-muted-foreground">Regular appearances at the Kingsport hearing office</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">15+ Years in Model City</h4>
                      <p className="text-muted-foreground">Deep roots in the Kingsport community</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Contingency Fees Only</h4>
                      <p className="text-muted-foreground">No upfront costs—we get paid when you win</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Handle All Appeal Levels</h4>
                      <p className="text-muted-foreground">From initial application through federal court</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Disabilities We Handle in Kingsport</h2>
                <p className="text-muted-foreground mb-4">
                  Kingsport workers suffer various disabling conditions that prevent employment:
                </p>
                <div className="grid md:grid-cols-2 gap-4 text-muted-foreground">
                  <ul className="space-y-2">
                    <li>• Back and spine injuries from manufacturing work</li>
                    <li>• Chemical exposure complications (Eastman workers)</li>
                    <li>• Depression, anxiety, and PTSD</li>
                    <li>• Heart disease and cardiovascular conditions</li>
                    <li>• Diabetes complications and neuropathy</li>
                    <li>• Arthritis and degenerative joint disease</li>
                  </ul>
                  <ul className="space-y-2">
                    <li>• Cancer and treatment side effects</li>
                    <li>• COPD and chronic respiratory illness</li>
                    <li>• Neurological disorders (MS, Parkinson's)</li>
                    <li>• Chronic pain and fibromyalgia</li>
                    <li>• Bipolar and severe mental illness</li>
                    <li>• Kidney disease requiring dialysis</li>
                  </ul>
                </div>
              </div>

              <Card className="p-8 bg-accent/5 border-accent/20">
                <h3 className="text-2xl font-display font-bold mb-4">Kingsport ODAR Hearings</h3>
                <p className="text-muted-foreground mb-4">
                  Kingsport residents have a significant advantage—the Office of Disability Adjudication and Review (ODAR) hearing 
                  office is located right here in Kingsport at 2909 East Stone Drive. This means you won't have to travel far for your 
                  disability hearing.
                </p>
                <p className="text-muted-foreground mb-4">
                  The Kingsport ODAR office serves Sullivan, Washington, Carter, Unicoi, and surrounding counties. Hearings are conducted 
                  by Administrative Law Judges (ALJs) who are familiar with local medical providers, employment conditions, and the 
                  regional economy.
                </p>
                <p className="text-muted-foreground">
                  We regularly appear before all Kingsport ALJs and know their preferences, questioning styles, and the evidence they 
                  find most persuasive. This local knowledge gives our Kingsport clients a significant advantage.
                </p>
              </Card>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Medical Evidence from Kingsport Providers</h2>
                <p className="text-muted-foreground mb-4">
                  Strong medical evidence is the foundation of every successful disability case. We obtain comprehensive records from:
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Holston Valley Medical Center and Ballad Health facilities</li>
                  <li>• Kingsport orthopedic surgeons and spine specialists</li>
                  <li>• Pain management clinics throughout Sullivan County</li>
                  <li>• Mental health providers and Frontier Health</li>
                  <li>• Cardiologists, pulmonologists, and other specialists</li>
                  <li>• Primary care physicians in Kingsport, Colonial Heights, and Bloomingdale</li>
                </ul>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Kingsport Eastman Chemical Workers</h2>
                <p className="text-muted-foreground">
                  Many Kingsport disability claims involve current or former Eastman Chemical employees. Chemical exposure, repetitive 
                  motion injuries, and workplace accidents at Eastman can lead to disabling conditions. We have extensive experience 
                  representing Eastman workers in disability claims, understanding both the work environment and the unique medical 
                  issues that can arise from chemical manufacturing employment.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-display font-bold mb-6">Kingsport Disability Lawyers Ready to Help</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Get the SSDI benefits you've earned. Call our Kingsport office today for a free disability case evaluation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact">
                  <Button size="lg" variant="hero">
                    Schedule Free Consultation
                  </Button>
                </Link>
                <Link to="/disability">
                  <Button size="lg" variant="outline">
                    Learn About Disability Claims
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

export default KingsportDisability;
