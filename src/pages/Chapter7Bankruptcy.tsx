import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle } from "lucide-react";
import { Link } from "react-router-dom";

const Chapter7Bankruptcy = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Chapter 7 Bankruptcy
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Fast debt relief in 3-4 months. Eliminate credit cards, medical bills, and personal loans.
              </p>
              <Link to="/contact">
                <Button size="lg" variant="hero">
                  Check Your Eligibility
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto space-y-12">
              <div>
                <h2 className="text-4xl font-display font-bold mb-6">What is Chapter 7 Bankruptcy?</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Chapter 7 bankruptcy, often called "liquidation bankruptcy," allows you to eliminate most unsecured debts 
                  in just 3-4 months. It's the fastest and most common form of bankruptcy for individuals and families struggling 
                  with overwhelming debt. Most Chapter 7 filers keep all or most of their property through exemptions protected 
                  under Tennessee law.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-semibold mb-6 flex items-center gap-3">
                    <CheckCircle2 className="h-8 w-8 text-accent" />
                    Debts You CAN Eliminate
                  </h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span>Credit card debt</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span>Medical bills</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span>Personal loans and payday loans</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span>Collection accounts and repossession deficiencies</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span>Old income taxes (3+ years old in most cases)</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-2xl font-semibold mb-6 flex items-center gap-3">
                    <XCircle className="h-8 w-8 text-destructive" />
                    Debts You CANNOT Eliminate
                  </h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <XCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                      <span>Most student loans</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <XCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                      <span>Recent income taxes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <XCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                      <span>Child support and alimony</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <XCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                      <span>Court fines and criminal restitution</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <XCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                      <span>Debts from fraud or willful injury</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">The Chapter 7 Process</h2>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent font-bold shrink-0">1</div>
                    <div>
                      <h4 className="font-semibold mb-1">Free Consultation</h4>
                      <p className="text-muted-foreground">We review your finances and determine if Chapter 7 is right for you.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent font-bold shrink-0">2</div>
                    <div>
                      <h4 className="font-semibold mb-1">Credit Counseling & Filing</h4>
                      <p className="text-muted-foreground">Complete required credit counseling course. We prepare and file your bankruptcy petition.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent font-bold shrink-0">3</div>
                    <div>
                      <h4 className="font-semibold mb-1">Automatic Stay Takes Effect</h4>
                      <p className="text-muted-foreground">Creditors must stop all collection activities immediately—no more calls or lawsuits.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent font-bold shrink-0">4</div>
                    <div>
                      <h4 className="font-semibold mb-1">Meeting of Creditors (341 Meeting)</h4>
                      <p className="text-muted-foreground">Brief meeting with bankruptcy trustee. We'll prepare you and attend with you.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent font-bold shrink-0">5</div>
                    <div>
                      <h4 className="font-semibold mb-1">Discharge (3-4 Months)</h4>
                      <p className="text-muted-foreground">Your debts are eliminated. You're free to start rebuilding your financial future.</p>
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
              <h2 className="text-4xl font-display font-bold mb-6">Is Chapter 7 Right for You?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Find out if you qualify for Chapter 7 bankruptcy in a free, confidential consultation.
              </p>
              <Link to="/contact">
                <Button size="lg" variant="hero">
                  Get Your Free Case Evaluation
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

export default Chapter7Bankruptcy;
