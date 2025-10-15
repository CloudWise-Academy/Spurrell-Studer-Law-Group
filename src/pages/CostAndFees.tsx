import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle2, DollarSign, CreditCard, FileText, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import { ServiceSchema, BreadcrumbSchema } from "@/components/SchemaMarkup";
import { Helmet } from "react-helmet-async";

const CostAndFees = () => {
  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Legal Fees & Costs | Transparent Pricing | Johnson City Law Firm</title>
        <meta name="description" content="Transparent legal fees with flexible payment options. Free consultations, contingency fees for injury cases, flat rates for bankruptcy. No hidden costs." />
      </Helmet>
      <ServiceSchema 
        name="Legal Fee Consultation"
        description="Transparent legal fee structures including contingency fees, flat rates, and flexible payment plans for clients in Johnson City, Bristol, and Kingsport."
        serviceType="Legal Consultation"
      />
      <BreadcrumbSchema items={[
        { name: "Home", url: "/" },
        { name: "Cost & Fees", url: "/cost-and-fees" }
      ]} />
      <Navigation />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Transparent Legal Fees
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                No surprises. No hidden costs. Just honest pricing and flexible payment options.
              </p>
              <Link to="/contact">
                <Button size="lg" variant="hero">
                  Get Your Free Consultation
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Our Pricing Promise */}
        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center mb-16">
              <h2 className="text-4xl font-display font-bold mb-6">Our Pricing Promise</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Quality legal representation shouldn't be a mystery. We believe in upfront, honest pricing 
                so you can make informed decisions about your legal needs.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <Card className="p-6 text-center">
                <div className="mb-4 inline-flex p-3 rounded-xl bg-accent/10">
                  <Shield className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-2">No Hidden Fees</h3>
                <p className="text-muted-foreground">
                  All costs discussed upfront during your free consultation
                </p>
              </Card>

              <Card className="p-6 text-center">
                <div className="mb-4 inline-flex p-3 rounded-xl bg-accent/10">
                  <CreditCard className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Flexible Payment Plans</h3>
                <p className="text-muted-foreground">
                  Payment options designed to work with your budget
                </p>
              </Card>

              <Card className="p-6 text-center">
                <div className="mb-4 inline-flex p-3 rounded-xl bg-accent/10">
                  <FileText className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Written Fee Agreement</h3>
                <p className="text-muted-foreground">
                  Everything in writing before we begin work
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Fee Structures by Practice Area */}
        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <h2 className="text-4xl font-display font-bold text-center mb-16">Fee Structures by Practice Area</h2>
            
            <div className="max-w-5xl mx-auto space-y-8">
              {/* Personal Injury - Contingency */}
              <Card className="p-8">
                <div className="flex items-start gap-6">
                  <div className="p-4 rounded-xl bg-accent/10 shrink-0">
                    <DollarSign className="h-10 w-10 text-accent" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-display font-semibold mb-4">Personal Injury Cases</h3>
                    <div className="mb-4">
                      <span className="text-3xl font-bold text-accent">Contingency Fee</span>
                      <span className="text-muted-foreground ml-2">- No upfront costs</span>
                    </div>
                    <p className="text-muted-foreground mb-6">
                      We only get paid if you win. Our fee is a percentage of your settlement or award, 
                      typically 33% before trial. You pay nothing unless we recover compensation for you.
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">Free case evaluation</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">No attorney fees unless we win</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">We advance case costs (medical records, expert witnesses)</span>
                      </li>
                    </ul>
                    <div className="mt-6 p-4 bg-accent/5 rounded-lg">
                      <p className="text-sm font-semibold mb-1">Covers:</p>
                      <p className="text-sm text-muted-foreground">
                        Auto accidents, slip and fall, workplace injuries, medical malpractice, wrongful death
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Bankruptcy - Flat Fee */}
              <Card className="p-8">
                <div className="flex items-start gap-6">
                  <div className="p-4 rounded-xl bg-accent/10 shrink-0">
                    <FileText className="h-10 w-10 text-accent" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-display font-semibold mb-4">Bankruptcy Cases</h3>
                    <div className="mb-4">
                      <span className="text-3xl font-bold text-accent">Flat Fee</span>
                      <span className="text-muted-foreground ml-2">- Predictable costs</span>
                    </div>
                    <p className="text-muted-foreground mb-6">
                      One flat fee covers all attorney services from start to finish. No hourly billing surprises. 
                      Payment plans available to fit your budget during this difficult time.
                    </p>
                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                      <div className="p-4 border rounded-lg">
                        <p className="font-semibold mb-2">Chapter 7 Bankruptcy</p>
                        <p className="text-2xl font-bold text-accent mb-2">$1,200 - $1,800</p>
                        <p className="text-sm text-muted-foreground">Plus $338 court filing fee</p>
                      </div>
                      <div className="p-4 border rounded-lg">
                        <p className="font-semibold mb-2">Chapter 13 Bankruptcy</p>
                        <p className="text-2xl font-bold text-accent mb-2">$3,000 - $4,500</p>
                        <p className="text-sm text-muted-foreground">Plus $313 court filing fee</p>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">Free initial consultation</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">Flexible payment plans available</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">All attorney services included in flat fee</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </Card>

              {/* SSDI - Contingency */}
              <Card className="p-8">
                <div className="flex items-start gap-6">
                  <div className="p-4 rounded-xl bg-accent/10 shrink-0">
                    <DollarSign className="h-10 w-10 text-accent" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-display font-semibold mb-4">Social Security Disability (SSDI)</h3>
                    <div className="mb-4">
                      <span className="text-3xl font-bold text-accent">Contingency Fee</span>
                      <span className="text-muted-foreground ml-2">- Capped by law</span>
                    </div>
                    <p className="text-muted-foreground mb-6">
                      SSDI fees are regulated by federal law. You pay nothing upfront and nothing unless you win. 
                      Our fee is 25% of your back pay, capped at $7,200.
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">Free consultation and case review</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">Fee paid directly from back pay by Social Security</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">Maximum fee of $7,200 (25% of back pay, whichever is less)</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </Card>

              {/* Other Practice Areas - Hourly or Flat */}
              <Card className="p-8">
                <div className="flex items-start gap-6">
                  <div className="p-4 rounded-xl bg-accent/10 shrink-0">
                    <CreditCard className="h-10 w-10 text-accent" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-display font-semibold mb-4">Other Legal Services</h3>
                    <div className="mb-4">
                      <span className="text-3xl font-bold text-accent">Hourly or Flat Fee</span>
                      <span className="text-muted-foreground ml-2">- Case dependent</span>
                    </div>
                    <p className="text-muted-foreground mb-6">
                      For family law, criminal defense, estate planning, and business law matters, fees vary 
                      based on case complexity. We'll provide a detailed estimate during your consultation.
                    </p>
                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                      <div className="p-4 border rounded-lg">
                        <p className="font-semibold mb-2">Family Law</p>
                        <p className="text-sm text-muted-foreground">Hourly or flat fee based on complexity</p>
                      </div>
                      <div className="p-4 border rounded-lg">
                        <p className="font-semibold mb-2">Criminal Defense</p>
                        <p className="text-sm text-muted-foreground">Flat fee for most cases</p>
                      </div>
                      <div className="p-4 border rounded-lg">
                        <p className="font-semibold mb-2">Estate Planning</p>
                        <p className="text-sm text-muted-foreground">Flat fee packages available</p>
                      </div>
                      <div className="p-4 border rounded-lg">
                        <p className="font-semibold mb-2">Business Law</p>
                        <p className="text-sm text-muted-foreground">Hourly or retainer arrangements</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Payment Options */}
        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-display font-bold text-center mb-12">Flexible Payment Options</h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <Card className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Payment Plans</h3>
                  <p className="text-muted-foreground mb-4">
                    We understand legal fees can be a burden during difficult times. We offer flexible 
                    payment plans for bankruptcy and other flat-fee cases.
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span>Low down payment options</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span>Monthly installments available</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span>No interest on payment plans</span>
                    </li>
                  </ul>
                </Card>

                <Card className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Accepted Payment Methods</h3>
                  <p className="text-muted-foreground mb-4">
                    We accept multiple forms of payment to make the process as convenient as possible.
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span>Cash, check, or money order</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span>Credit and debit cards</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span>Bank transfers</span>
                    </li>
                  </ul>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-display font-bold text-center mb-12">Common Fee Questions</h2>
              
              <div className="space-y-6">
                <Card className="p-6">
                  <h3 className="text-lg font-semibold mb-2">What if I can't afford attorney fees?</h3>
                  <p className="text-muted-foreground">
                    For personal injury and SSDI cases, you pay nothing upfront. For bankruptcy and other 
                    matters, we offer flexible payment plans. During your free consultation, we'll work with 
                    you to find a solution that fits your budget.
                  </p>
                </Card>

                <Card className="p-6">
                  <h3 className="text-lg font-semibold mb-2">Are there any additional costs beyond attorney fees?</h3>
                  <p className="text-muted-foreground">
                    Some cases have additional costs like court filing fees, expert witness fees, or medical 
                    record costs. We'll explain all potential costs upfront. For contingency cases, we advance 
                    these costs and are only reimbursed if we win.
                  </p>
                </Card>

                <Card className="p-6">
                  <h3 className="text-lg font-semibold mb-2">Do you offer free consultations?</h3>
                  <p className="text-muted-foreground">
                    Yes! We offer free consultations for all practice areas. This allows us to understand your 
                    situation, explain your options, and provide a clear fee estimate before you make any commitment.
                  </p>
                </Card>

                <Card className="p-6">
                  <h3 className="text-lg font-semibold mb-2">When do I pay attorney fees?</h3>
                  <p className="text-muted-foreground">
                    Payment timing depends on the case type: Personal injury and SSDI fees are paid from your 
                    settlement or award. Bankruptcy and flat-fee cases may require partial payment before filing. 
                    Hourly cases typically require a retainer upfront. We'll clearly explain the payment schedule 
                    in your written fee agreement.
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-display font-bold mb-6">Get a Clear Fee Estimate Today</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Schedule your free consultation to discuss your case and get transparent pricing. 
                No obligations, no hidden fees, no surprises.
              </p>
              <Link to="/contact">
                <Button size="lg" variant="hero">
                  Schedule Free Consultation
                </Button>
              </Link>
              <p className="text-sm text-muted-foreground mt-4">
                Available for calls within 1 hour during business hours
              </p>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default CostAndFees;

