import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Phone, Mail, FileText, Calendar, MessageSquare, Gavel, CheckCircle2, Clock } from "lucide-react";
import { Link } from "react-router-dom";

const OurProcess = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                What to Expect: Our Process
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Transparency from day one. Here's exactly what happens when you choose Premier Law.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="hero" asChild>
                  <Link to="/contact">Start Your Free Consultation</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="tel:+14239286106">(423) 928-6106</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Our Commitment */}
        <section className="py-16 bg-accent/5 border-y border-border/50">
          <div className="container px-4 mx-auto">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl font-display font-bold text-center mb-12">Our Communication Commitment</h2>
              <div className="grid md:grid-cols-3 gap-8">
                <Card className="p-6 text-center border-border/50">
                  <Clock className="h-12 w-12 text-accent mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">&lt; 1 Hour Response</h3>
                  <p className="text-muted-foreground">
                    We respond to all inquiries within 1 hour during business hours (Mon-Fri, 8 AM - 6 PM)
                  </p>
                </Card>
                <Card className="p-6 text-center border-border/50">
                  <MessageSquare className="h-12 w-12 text-accent mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Weekly Updates</h3>
                  <p className="text-muted-foreground">
                    Regular case status updates via your preferred method: email, text, or phone call
                  </p>
                </Card>
                <Card className="p-6 text-center border-border/50">
                  <CheckCircle2 className="h-12 w-12 text-accent mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Honest Assessments</h3>
                  <p className="text-muted-foreground">
                    We'll tell you the truth about your case, even if it means referring you elsewhere
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Step-by-Step Process */}
        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-display font-bold text-center mb-16">Your Journey With Us: 6 Steps</h2>
              
              <div className="space-y-12">
                {/* Step 1 */}
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                      <Phone className="h-8 w-8 text-accent" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-2xl font-display font-bold">Step 1: Initial Contact</h3>
                      <span className="text-sm bg-accent/10 text-accent px-3 py-1 rounded-full font-semibold">
                        Same Day
                      </span>
                    </div>
                    <p className="text-muted-foreground mb-4">
                      Call us, submit a form, or chat with our AI assistant. We'll respond within 1 hour during 
                      business hours to schedule your free consultation.
                    </p>
                    <div className="bg-muted/30 p-4 rounded-lg">
                      <p className="text-sm font-semibold mb-2">What happens:</p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• You'll receive confirmation of your inquiry within minutes</li>
                        <li>• We'll schedule a consultation at your convenience (in-person, phone, or video)</li>
                        <li>• You'll get a checklist of documents to prepare (if applicable)</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                      <Calendar className="h-8 w-8 text-accent" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-2xl font-display font-bold">Step 2: Free Consultation</h3>
                      <span className="text-sm bg-accent/10 text-accent px-3 py-1 rounded-full font-semibold">
                        45-60 Minutes
                      </span>
                    </div>
                    <p className="text-muted-foreground mb-4">
                      Meet with an experienced attorney who will listen to your situation, answer your questions, 
                      and provide an honest case assessment.
                    </p>
                    <div className="bg-muted/30 p-4 rounded-lg">
                      <p className="text-sm font-semibold mb-2">What we'll discuss:</p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Your legal situation and goals</li>
                        <li>• Realistic outcomes and timeline</li>
                        <li>• Our fee structure and payment options</li>
                        <li>• Next steps if you decide to hire us</li>
                        <li>• Alternative options if we're not the right fit</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                      <FileText className="h-8 w-8 text-accent" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-2xl font-display font-bold">Step 3: Engagement & Document Gathering</h3>
                      <span className="text-sm bg-accent/10 text-accent px-3 py-1 rounded-full font-semibold">
                        Week 1
                      </span>
                    </div>
                    <p className="text-muted-foreground mb-4">
                      Sign the engagement agreement and provide necessary documents. We handle the heavy lifting 
                      of gathering records, evidence, and filing paperwork.
                    </p>
                    <div className="bg-muted/30 p-4 rounded-lg">
                      <p className="text-sm font-semibold mb-2">What we need from you:</p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Signed retainer agreement</li>
                        <li>• Initial documents (varies by case type)</li>
                        <li>• Authorization to request records on your behalf</li>
                        <li>• Payment arrangement (retainer, contingency fee, or payment plan)</li>
                      </ul>
                      <p className="text-sm font-semibold mt-3 mb-2">What we do:</p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Request medical records, police reports, financial documents</li>
                        <li>• Investigate your case thoroughly</li>
                        <li>• Send you a welcome packet with your case timeline</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                      <Mail className="h-8 w-8 text-accent" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-2xl font-display font-bold">Step 4: Active Case Work</h3>
                      <span className="text-sm bg-accent/10 text-accent px-3 py-1 rounded-full font-semibold">
                        Ongoing
                      </span>
                    </div>
                    <p className="text-muted-foreground mb-4">
                      We aggressively pursue your case while keeping you informed every step of the way. 
                      You'll receive weekly status updates and can contact us anytime.
                    </p>
                    <div className="bg-muted/30 p-4 rounded-lg">
                      <p className="text-sm font-semibold mb-2">During this phase:</p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Weekly email/text updates on case progress</li>
                        <li>• Immediate notification of major developments</li>
                        <li>• Responses to your questions within 24 hours</li>
                        <li>• Access to our client portal for 24/7 case status</li>
                        <li>• Preparation for hearings, depositions, or negotiations</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Step 5 */}
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                      <Gavel className="h-8 w-8 text-accent" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-2xl font-display font-bold">Step 5: Resolution</h3>
                      <span className="text-sm bg-accent/10 text-accent px-3 py-1 rounded-full font-semibold">
                        Varies by Case
                      </span>
                    </div>
                    <p className="text-muted-foreground mb-4">
                      Whether through settlement, discharge, approval, or trial victory—we'll fight until 
                      we achieve the best possible outcome for your situation.
                    </p>
                    <div className="bg-muted/30 p-4 rounded-lg">
                      <p className="text-sm font-semibold mb-2">Possible outcomes:</p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Bankruptcy discharge (3-6 months for Chapter 7)</li>
                        <li>• SSDI benefits approval and back pay</li>
                        <li>• Personal injury settlement or trial verdict</li>
                        <li>• Favorable divorce/custody agreement</li>
                        <li>• Criminal charges reduced or dismissed</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Step 6 */}
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                      <CheckCircle2 className="h-8 w-8 text-accent" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-2xl font-display font-bold">Step 6: Case Closure & Follow-Up</h3>
                      <span className="text-sm bg-accent/10 text-accent px-3 py-1 rounded-full font-semibold">
                        Final Week
                      </span>
                    </div>
                    <p className="text-muted-foreground mb-4">
                      We ensure all paperwork is finalized, funds are distributed properly, and you understand 
                      your next steps. Our relationship doesn't end when your case does.
                    </p>
                    <div className="bg-muted/30 p-4 rounded-lg">
                      <p className="text-sm font-semibold mb-2">What happens:</p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Final case summary and documentation provided</li>
                        <li>• Settlement funds disbursed (if applicable)</li>
                        <li>• Post-case guidance (e.g., credit rebuilding after bankruptcy)</li>
                        <li>• You're always welcome to contact us with questions</li>
                        <li>• We'll be here for any future legal needs</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Average Timelines by Practice Area */}
        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-4xl font-display font-bold text-center mb-12">Average Case Timelines</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 border-border/50">
                  <h3 className="text-xl font-semibold mb-4">Chapter 7 Bankruptcy</h3>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-2 w-full bg-accent/20 rounded-full overflow-hidden">
                      <div className="h-full w-3/4 bg-accent rounded-full"></div>
                    </div>
                    <span className="text-sm font-semibold whitespace-nowrap">3-4 months</span>
                  </div>
                  <p className="text-sm text-muted-foreground">From filing to discharge</p>
                </Card>

                <Card className="p-6 border-border/50">
                  <h3 className="text-xl font-semibold mb-4">Chapter 13 Bankruptcy</h3>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-2 w-full bg-accent/20 rounded-full overflow-hidden">
                      <div className="h-full w-full bg-accent rounded-full"></div>
                    </div>
                    <span className="text-sm font-semibold whitespace-nowrap">3-5 years</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Payment plan duration</p>
                </Card>

                <Card className="p-6 border-border/50">
                  <h3 className="text-xl font-semibold mb-4">SSDI Initial Application</h3>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-2 w-full bg-accent/20 rounded-full overflow-hidden">
                      <div className="h-full w-1/2 bg-accent rounded-full"></div>
                    </div>
                    <span className="text-sm font-semibold whitespace-nowrap">3-6 months</span>
                  </div>
                  <p className="text-sm text-muted-foreground">From submission to decision</p>
                </Card>

                <Card className="p-6 border-border/50">
                  <h3 className="text-xl font-semibold mb-4">SSDI Appeals</h3>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-2 w-full bg-accent/20 rounded-full overflow-hidden">
                      <div className="h-full w-5/6 bg-accent rounded-full"></div>
                    </div>
                    <span className="text-sm font-semibold whitespace-nowrap">12-18 months</span>
                  </div>
                  <p className="text-sm text-muted-foreground">For administrative hearing</p>
                </Card>

                <Card className="p-6 border-border/50">
                  <h3 className="text-xl font-semibold mb-4">Personal Injury Settlement</h3>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-2 w-full bg-accent/20 rounded-full overflow-hidden">
                      <div className="h-full w-2/3 bg-accent rounded-full"></div>
                    </div>
                    <span className="text-sm font-semibold whitespace-nowrap">6-12 months</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Negotiated settlements</p>
                </Card>

                <Card className="p-6 border-border/50">
                  <h3 className="text-xl font-semibold mb-4">Personal Injury Trial</h3>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-2 w-full bg-accent/20 rounded-full overflow-hidden">
                      <div className="h-full w-full bg-accent rounded-full"></div>
                    </div>
                    <span className="text-sm font-semibold whitespace-nowrap">18-24 months</span>
                  </div>
                  <p className="text-sm text-muted-foreground">If settlement not reached</p>
                </Card>

                <Card className="p-6 border-border/50">
                  <h3 className="text-xl font-semibold mb-4">Divorce (Uncontested)</h3>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-2 w-full bg-accent/20 rounded-full overflow-hidden">
                      <div className="h-full w-1/3 bg-accent rounded-full"></div>
                    </div>
                    <span className="text-sm font-semibold whitespace-nowrap">2-3 months</span>
                  </div>
                  <p className="text-sm text-muted-foreground">With agreement in place</p>
                </Card>

                <Card className="p-6 border-border/50">
                  <h3 className="text-xl font-semibold mb-4">Criminal Defense</h3>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-2 w-full bg-accent/20 rounded-full overflow-hidden">
                      <div className="h-full w-1/2 bg-accent rounded-full"></div>
                    </div>
                    <span className="text-sm font-semibold whitespace-nowrap">3-12 months</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Varies by charge severity</p>
                </Card>
              </div>
              <p className="text-sm text-muted-foreground text-center mt-8">
                *These are average timelines. Your case may be faster or slower depending on complexity, 
                court schedules, and other factors. We'll provide a personalized timeline during your consultation.
              </p>
            </div>
          </div>
        </section>

        {/* What You'll Need */}
        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-display font-bold text-center mb-12">Documents to Prepare</h2>
              <p className="text-lg text-muted-foreground text-center mb-12">
                Gathering these documents before your consultation will help us evaluate your case faster. 
                Don't worry if you don't have everything—we can help you obtain missing records.
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                <Card className="p-6 border-border/50">
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <FileText className="h-6 w-6 text-accent" />
                    Bankruptcy Cases
                  </h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Pay stubs (last 6 months)</li>
                    <li>• Tax returns (last 2 years)</li>
                    <li>• List of debts and creditors</li>
                    <li>• Bank statements (last 3 months)</li>
                    <li>• Mortgage/lease documents</li>
                    <li>• Vehicle titles and loan info</li>
                  </ul>
                </Card>

                <Card className="p-6 border-border/50">
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <FileText className="h-6 w-6 text-accent" />
                    Disability Claims
                  </h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Medical records and test results</li>
                    <li>• List of treating physicians</li>
                    <li>• Prescription medication list</li>
                    <li>• Work history (last 15 years)</li>
                    <li>• Previous SSDI denial letter (if applicable)</li>
                    <li>• Any disability evaluation reports</li>
                  </ul>
                </Card>

                <Card className="p-6 border-border/50">
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <FileText className="h-6 w-6 text-accent" />
                    Personal Injury
                  </h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Accident report (police/incident)</li>
                    <li>• Photos of injuries and accident scene</li>
                    <li>• Medical records and bills</li>
                    <li>• Insurance information (yours and theirs)</li>
                    <li>• Witness contact information</li>
                    <li>• Lost wage documentation</li>
                  </ul>
                </Card>

                <Card className="p-6 border-border/50">
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <FileText className="h-6 w-6 text-accent" />
                    Family Law
                  </h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Marriage certificate</li>
                    <li>• Financial records and assets list</li>
                    <li>• Children's birth certificates</li>
                    <li>• Pre/post-nuptial agreements</li>
                    <li>• Tax returns (last 3 years)</li>
                    <li>• Any existing court orders</li>
                  </ul>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-display font-bold mb-6">Ready to Get Started?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Schedule your free consultation today. We'll respond within 1 hour and walk you through 
                every step of your case.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="xl" variant="hero" asChild>
                  <Link to="/contact">Schedule Free Consultation</Link>
                </Button>
                <Button size="xl" variant="outline" asChild>
                  <a href="tel:+14239286106">Call (423) 928-6106</a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default OurProcess;
