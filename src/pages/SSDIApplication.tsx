import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const SSDIApplication = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                SSDI Application Process
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Expert guidance through every step of your Social Security Disability application
              </p>
              <Link to="/contact">
                <Button size="lg" variant="hero">
                  Start Your Application
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto space-y-12">
              <div>
                <h2 className="text-4xl font-display font-bold mb-6">Navigating the SSDI Application</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Applying for Social Security Disability benefits is complex and time-consuming. The application requires 
                  detailed medical information, work history, and supporting documentation. Mistakes or incomplete information 
                  lead to delays or denials. Our experienced attorneys handle everything, ensuring your application is thorough, 
                  accurate, and presents the strongest possible case for approval.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">The Application Process</h2>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent font-bold shrink-0">1</div>
                    <div>
                      <h4 className="font-semibold mb-1">Free Initial Consultation</h4>
                      <p className="text-muted-foreground">We review your medical condition, work history, and determine if you qualify for SSDI benefits.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent font-bold shrink-0">2</div>
                    <div>
                      <h4 className="font-semibold mb-1">Gather Medical Evidence</h4>
                      <p className="text-muted-foreground">We obtain medical records, doctor statements, test results, and any other evidence supporting your disability claim.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent font-bold shrink-0">3</div>
                    <div>
                      <h4 className="font-semibold mb-1">Complete Application Forms</h4>
                      <p className="text-muted-foreground">We accurately complete all SSA forms including detailed work history, daily activities, and medical treatment information.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent font-bold shrink-0">4</div>
                    <div>
                      <h4 className="font-semibold mb-1">Submit Application</h4>
                      <p className="text-muted-foreground">We file your application with supporting documentation to Social Security Administration.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent font-bold shrink-0">5</div>
                    <div>
                      <h4 className="font-semibold mb-1">Monitor & Respond</h4>
                      <p className="text-muted-foreground">We handle all communication with SSA, respond to requests for additional information, and keep you updated on progress.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent font-bold shrink-0">6</div>
                    <div>
                      <h4 className="font-semibold mb-1">Decision (or Appeal if Needed)</h4>
                      <p className="text-muted-foreground">If approved, we help you understand your benefits. If denied, we immediately begin the appeals process.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">What Information Do You Need?</h2>
                <p className="text-muted-foreground mb-4">To prepare your application, gather:</p>
                <ul className="grid md:grid-cols-2 gap-3 text-muted-foreground">
                  <li>• Social Security number</li>
                  <li>• Birth certificate or proof of age</li>
                  <li>• Names/addresses of doctors & hospitals</li>
                  <li>• Medications you're currently taking</li>
                  <li>• Medical test results & records</li>
                  <li>• Work history for last 15 years</li>
                  <li>• W-2 forms or tax returns</li>
                  <li>• Dates of military service (if applicable)</li>
                </ul>
                <p className="text-muted-foreground mt-4">Don't worry if you don't have everything—we'll help you obtain missing documents.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-display font-bold mb-6">Ready to Apply?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Don't navigate this complex process alone. Let our experienced team handle your application.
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

export default SSDIApplication;
