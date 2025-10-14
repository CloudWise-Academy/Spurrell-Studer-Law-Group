import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const JohnsonCityDisability = () => {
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
                Johnson City Disability Lawyer
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Expert SSDI representation for Johnson City and Washington County residents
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
                <h2 className="text-4xl font-display font-bold mb-6">Johnson City Social Security Disability Attorneys</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  If you're a Johnson City resident unable to work due to disability, our experienced SSDI attorneys can help you 
                  fight for the benefits you deserve. We've helped hundreds of Johnson City and Washington County residents win 
                  disability claims—from initial applications to federal court appeals.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Located right here in Johnson City, we understand the challenges facing disabled workers in our community. Whether 
                  your disability stems from work at ETSU, Johnson City Medical Center, local manufacturing, or elsewhere, we're 
                  here to navigate the complex Social Security system on your behalf.
                </p>
              </div>

              <div className="bg-muted/30 p-8 rounded-lg">
                <h3 className="text-2xl font-display font-bold mb-6">Why Johnson City Disability Claimants Choose Us</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Local Johnson City Office</h4>
                      <p className="text-muted-foreground">Conveniently located to serve Washington County residents</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Kingsport Hearing Experience</h4>
                      <p className="text-muted-foreground">Regularly represent clients at ODAR hearings in Kingsport</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">No Fees Unless We Win</h4>
                      <p className="text-muted-foreground">Contingency-based representation for all SSDI cases</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Handle All Appeals</h4>
                      <p className="text-muted-foreground">From initial denial through federal court litigation</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Common Disabilities in Johnson City</h2>
                <p className="text-muted-foreground mb-4">
                  We've successfully represented Johnson City clients with various disabling conditions:
                </p>
                <div className="grid md:grid-cols-2 gap-4 text-muted-foreground">
                  <ul className="space-y-2">
                    <li>• Back and spine disorders from physical labor</li>
                    <li>• Depression, anxiety, and PTSD</li>
                    <li>• Heart disease and cardiovascular conditions</li>
                    <li>• Diabetes and complications</li>
                    <li>• Arthritis and joint disorders</li>
                    <li>• Cancer and treatment side effects</li>
                  </ul>
                  <ul className="space-y-2">
                    <li>• COPD and respiratory conditions</li>
                    <li>• Neurological disorders (MS, Parkinson's)</li>
                    <li>• Chronic pain and fibromyalgia</li>
                    <li>• Bipolar disorder and schizophrenia</li>
                    <li>• Kidney disease and dialysis</li>
                    <li>• Stroke and brain injury</li>
                  </ul>
                </div>
              </div>

              <Card className="p-8 bg-accent/5 border-accent/20">
                <h3 className="text-2xl font-display font-bold mb-4">Johnson City SSDI Process</h3>
                <p className="text-muted-foreground mb-4">
                  Johnson City disability claims are processed by the Social Security Administration's regional office. Initial 
                  applications take 3-5 months. If denied, hearings are held at the Office of Disability Adjudication and Review 
                  (ODAR) in Kingsport, TN—about 30 minutes from Johnson City.
                </p>
                <p className="text-muted-foreground">
                  We attend every hearing with our Johnson City clients, prepare them thoroughly, present medical evidence from 
                  Johnson City Medical Center and other local providers, and cross-examine vocational experts to maximize approval chances.
                </p>
              </Card>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Medical Evidence from Johnson City Providers</h2>
                <p className="text-muted-foreground mb-4">
                  Strong medical evidence is crucial for SSDI approval. We obtain comprehensive records from:
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Johnson City Medical Center and Ballad Health facilities</li>
                  <li>• ETSU Physicians & Associates</li>
                  <li>• Local orthopedic, pain management, and specialist clinics</li>
                  <li>• Mental health providers and Frontier Health</li>
                  <li>• Physical therapy and rehabilitation centers</li>
                  <li>• Primary care physicians throughout Washington County</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-display font-bold mb-6">Get the Disability Benefits You Deserve</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Don't fight Social Security alone. Call our Johnson City disability lawyers today for a free consultation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact">
                  <Button size="lg" variant="hero">
                    Schedule Free Consultation
                  </Button>
                </Link>
                <Link to="/disability">
                  <Button size="lg" variant="outline">
                    Learn About SSDI Claims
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

export default JohnsonCityDisability;
