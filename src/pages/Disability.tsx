import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FileCheck, AlertCircle, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const Disability = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Social Security Disability (SSDI)
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Get the disability benefits you deserve. Expert representation from application to appeals.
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
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-display font-bold mb-6">Fighting for Your SSDI Benefits</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Social Security Disability Insurance (SSDI) provides crucial income for individuals who cannot work due 
                to a qualifying medical condition. Unfortunately, over 70% of initial applications are denied—often for 
                technical reasons, incomplete medical evidence, or procedural errors.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our experienced disability attorneys serve Johnson City, Bristol, Kingsport, and throughout the Tri-Cities. 
                We handle every stage of the process, from initial applications to federal court appeals, ensuring you have 
                the strongest case possible.
              </p>
            </div>
          </div>
        </section>

        {/* Why Clients Choose Us */}
        <section className="py-12 bg-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto">
              <h3 className="text-2xl font-display font-bold mb-6 text-center">Our Commitment to Disability Clients</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-2">Fast</div>
                  <p className="text-sm text-muted-foreground">Appeals filed quickly</p>
                </div>
                <div className="text-center border-x border-border">
                  <div className="text-3xl font-bold text-accent mb-2">Weekly</div>
                  <p className="text-sm text-muted-foreground">Updates on your claim status</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-2">Honest</div>
                  <p className="text-sm text-muted-foreground">Claim reviews from the start</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <h2 className="text-4xl font-display font-bold text-center mb-16">Our SSDI Services</h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <Link to="/disability/application">
                <Card className="p-8 hover-lift h-full cursor-pointer">
                  <div className="mb-6 inline-flex p-4 rounded-xl bg-accent/10">
                    <FileCheck className="h-10 w-10 text-accent" />
                  </div>
                  <h3 className="text-2xl font-display font-semibold mb-4">SSDI Application Process</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Navigate the complex application process with confidence. We gather medical records, complete 
                    paperwork accurately, and submit a comprehensive application that maximizes your approval chances.
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span>Complete application assistance</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span>Medical records collection & analysis</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span>Work history documentation</span>
                    </li>
                  </ul>
                </Card>
              </Link>

              <Link to="/disability/appeals">
                <Card className="p-8 hover-lift h-full cursor-pointer">
                  <div className="mb-6 inline-flex p-4 rounded-xl bg-accent/10">
                    <AlertCircle className="h-10 w-10 text-accent" />
                  </div>
                  <h3 className="text-2xl font-display font-semibold mb-4">SSDI Denials & Appeals</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Don't give up after a denial. We handle all levels of appeals including reconsideration, 
                    administrative hearings, Appeals Council review, and federal court litigation.
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span>Aggressive appeals representation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span>Administrative hearing preparation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span>Expert witness coordination</span>
                    </li>
                  </ul>
                </Card>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-display font-bold mb-8 text-center">Do You Qualify for SSDI?</h2>
              <div className="space-y-4 mb-8">
                <p className="text-muted-foreground">To qualify for SSDI benefits, you must meet these requirements:</p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span><strong>Medical Condition:</strong> A severe physical or mental impairment expected to last at least 12 months or result in death</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span><strong>Work History:</strong> Sufficient work credits (generally 5 out of the last 10 years)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span><strong>Inability to Work:</strong> Your condition prevents you from performing substantial gainful activity</span>
                  </li>
                </ul>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Common qualifying conditions include back injuries, arthritis, heart disease, depression, anxiety, PTSD, 
                cancer, diabetes complications, chronic pain, neurological disorders, and many others. We'll evaluate your 
                eligibility for free.
              </p>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl font-display font-bold mb-8">Common SSDI Questions</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Get answers to frequently asked questions about Social Security Disability.
              </p>
              <Link to="/disability/faq">
                <Button size="lg" variant="outline" className="mr-4">
                  View Disability FAQ
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="hero">
                  Start Your Free Evaluation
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

export default Disability;
