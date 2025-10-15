import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Shield, FileText, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { ServiceSchema, BreadcrumbSchema } from "@/components/SchemaMarkup";

const Bankruptcy = () => {
  return (
    <div className="min-h-screen">
      <ServiceSchema 
        name="Bankruptcy Law Services"
        description="Expert bankruptcy representation for Chapter 7 and Chapter 13 cases in Johnson City, Bristol, and Kingsport, TN."
        serviceType="Bankruptcy Law"
      />
      <BreadcrumbSchema items={[
        { name: "Home", url: "/" },
        { name: "Bankruptcy", url: "/bankruptcy" }
      ]} />
      <Navigation />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Bankruptcy Law
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                A fresh start is possible. Let us guide you through bankruptcy with compassion and expertise.
              </p>
              <Link to="/contact">
                <Button size="lg" variant="hero">
                  Free Consultation
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Overview */}
        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-display font-bold mb-6">Get Relief from Overwhelming Debt</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Bankruptcy isn't failure—it's a legal right designed to help honest people overcome financial hardship. 
                Whether you're drowning in credit card debt, facing foreclosure, or dealing with medical bills, bankruptcy 
                can provide the fresh start you need.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our experienced bankruptcy attorneys serve Johnson City, Bristol, Kingsport, and throughout the Tri-Cities. 
                We'll help you understand your options, protect your assets, and navigate the process with confidence.
              </p>
            </div>
          </div>
        </section>

        {/* Why Clients Choose Us */}
        <section className="py-12 bg-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto">
              <h3 className="text-2xl font-display font-bold mb-6 text-center">Our Commitment to You</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-2">&lt; 1 Hour</div>
                  <p className="text-sm text-muted-foreground">Response during business hours</p>
                </div>
                <div className="text-center border-x border-border">
                  <div className="text-3xl font-bold text-accent mb-2">Same-Day</div>
                  <p className="text-sm text-muted-foreground">Action on urgent matters</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-2">Honest</div>
                  <p className="text-sm text-muted-foreground">Debt relief guidance—always</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Types of Bankruptcy */}
        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <h2 className="text-4xl font-display font-bold text-center mb-16">Bankruptcy Options</h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <Link to="/bankruptcy/chapter-7">
                <Card className="p-8 hover-lift h-full cursor-pointer">
                  <div className="mb-6 inline-flex p-4 rounded-xl bg-accent/10">
                    <Shield className="h-10 w-10 text-accent" />
                  </div>
                  <h3 className="text-2xl font-display font-semibold mb-4">Chapter 7 Bankruptcy</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Eliminate most unsecured debts in 3-4 months. Often called "liquidation" bankruptcy, 
                    Chapter 7 can discharge credit cards, medical bills, and personal loans.
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span>Fast debt relief (3-4 months)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span>Most assets protected with exemptions</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span>Stops collection calls and lawsuits</span>
                    </li>
                  </ul>
                </Card>
              </Link>

              <Link to="/bankruptcy/chapter-13">
                <Card className="p-8 hover-lift h-full cursor-pointer">
                  <div className="mb-6 inline-flex p-4 rounded-xl bg-accent/10">
                    <FileText className="h-10 w-10 text-accent" />
                  </div>
                  <h3 className="text-2xl font-display font-semibold mb-4">Chapter 13 Bankruptcy</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Reorganize debt with a 3-5 year repayment plan. Keep your home and car while catching 
                    up on missed payments and eliminating unsecured debt.
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span>Stop foreclosure and keep your home</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span>Catch up on missed mortgage/car payments</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span>Lower monthly debt payments</span>
                    </li>
                  </ul>
                </Card>
              </Link>
            </div>
          </div>
        </section>

        {/* Common Questions */}
        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl font-display font-bold mb-8">Common Bankruptcy Questions</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Get answers to your bankruptcy questions and explore your options risk-free.
              </p>
              <Link to="/bankruptcy/faq">
                <Button size="lg" variant="outline" className="mr-4">
                  View FAQ
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="hero">
                  Schedule Free Consultation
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

export default Bankruptcy;
