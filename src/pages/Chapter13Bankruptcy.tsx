import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const Chapter13Bankruptcy = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Chapter 13 Bankruptcy
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Save your home from foreclosure. Catch up on missed payments with a manageable repayment plan.
              </p>
              <Link to="/contact">
                <Button size="lg" variant="hero">
                  Stop Foreclosure Now
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto space-y-12">
              <div>
                <h2 className="text-4xl font-display font-bold mb-6">What is Chapter 13 Bankruptcy?</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  Chapter 13 bankruptcy, also known as "reorganization bankruptcy" or the "wage earner's plan," allows you to 
                  keep your property while repaying debts through a court-approved 3-5 year repayment plan. It's ideal for 
                  homeowners facing foreclosure or individuals with regular income who need time to catch up on missed payments.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Unlike Chapter 7, Chapter 13 doesn't require you to liquidate assets. Instead, you make monthly payments to a 
                  bankruptcy trustee who distributes funds to creditors according to your plan.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Benefits of Chapter 13</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Stop Foreclosure</h4>
                      <p className="text-muted-foreground">Immediately halt foreclosure proceedings and keep your home</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Keep Your Assets</h4>
                      <p className="text-muted-foreground">Protect your home, car, and other valuable property</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Catch Up on Payments</h4>
                      <p className="text-muted-foreground">Spread missed mortgage/car payments over 3-5 years</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Lower Monthly Payments</h4>
                      <p className="text-muted-foreground">Consolidate debts into one affordable payment</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Eliminate Unsecured Debt</h4>
                      <p className="text-muted-foreground">Discharge remaining credit card and medical debt after plan completion</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Stop Collection Actions</h4>
                      <p className="text-muted-foreground">Creditors cannot sue, garnish wages, or repossess property</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Who Should File Chapter 13?</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  Chapter 13 is often the best choice if you:
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span>Are facing foreclosure and want to keep your home</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span>Have fallen behind on mortgage or car payments</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span>Have regular income but too much income to qualify for Chapter 7</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span>Own property with equity that exceeds bankruptcy exemptions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span>Need to catch up on tax debt or child support arrears</span>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">The Chapter 13 Process</h2>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent font-bold shrink-0">1</div>
                    <div>
                      <h4 className="font-semibold mb-1">Consultation & Plan Development</h4>
                      <p className="text-muted-foreground">We analyze your finances and create a repayment plan that fits your budget.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent font-bold shrink-0">2</div>
                    <div>
                      <h4 className="font-semibold mb-1">File Petition & Automatic Stay</h4>
                      <p className="text-muted-foreground">Filing immediately stops foreclosure, lawsuits, and collection calls.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent font-bold shrink-0">3</div>
                    <div>
                      <h4 className="font-semibold mb-1">Meeting of Creditors & Confirmation Hearing</h4>
                      <p className="text-muted-foreground">Court approves your repayment plan. We represent you at all hearings.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent font-bold shrink-0">4</div>
                    <div>
                      <h4 className="font-semibold mb-1">Make Monthly Payments (3-5 Years)</h4>
                      <p className="text-muted-foreground">One monthly payment to trustee covers all debts. We monitor your case.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent font-bold shrink-0">5</div>
                    <div>
                      <h4 className="font-semibold mb-1">Discharge</h4>
                      <p className="text-muted-foreground">Remaining unsecured debts eliminated. You keep your home and assets.</p>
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
              <h2 className="text-4xl font-display font-bold mb-6">Save Your Home Today</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Don't wait until it's too late. Stop foreclosure and protect your family's future.
              </p>
              <Link to="/contact">
                <Button size="lg" variant="hero">
                  Schedule Emergency Consultation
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

export default Chapter13Bankruptcy;
