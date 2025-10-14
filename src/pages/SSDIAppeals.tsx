import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";

const SSDIAppeals = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                SSDI Denials & Appeals
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Don't give up. We fight SSDI denials at every level and win.
              </p>
              <Link to="/contact">
                <Button size="lg" variant="hero">
                  Appeal Your Denial
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto">
              <div className="bg-accent/10 border-l-4 border-accent p-6 rounded-r-lg mb-12 flex gap-4">
                <AlertTriangle className="h-6 w-6 text-accent shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2">Time Is Critical</h3>
                  <p className="text-muted-foreground">
                    You have only <strong>60 days</strong> from receiving your denial notice to file an appeal. 
                    Missing this deadline means starting over from scratch. Contact us immediately.
                  </p>
                </div>
              </div>

              <h2 className="text-4xl font-display font-bold mb-6">Why Are SSDI Claims Denied?</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Over 70% of initial SSDI applications are denied. Common reasons include:
              </p>
              <ul className="space-y-3 text-muted-foreground mb-8">
                <li>• Insufficient medical evidence to support disability claim</li>
                <li>• Incomplete or inaccurate application information</li>
                <li>• Medical condition not expected to last 12+ months</li>
                <li>• Social Security determines you can perform other work</li>
                <li>• Failure to follow prescribed treatment without good reason</li>
                <li>• Lack of recent medical treatment documentation</li>
                <li>• Technical or procedural errors in the application</li>
              </ul>
              <p className="text-lg text-muted-foreground leading-relaxed">
                A denial doesn't mean you don't deserve benefits—it often means your case wasn't presented properly. 
                That's where our experience makes the difference.
              </p>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-display font-bold mb-8">The Four Levels of SSDI Appeals</h2>
              <div className="space-y-6">
                <div className="bg-card border rounded-lg p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent font-bold shrink-0">1</div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Reconsideration</h3>
                      <p className="text-muted-foreground mb-2">
                        <strong>Deadline:</strong> 60 days from denial notice
                      </p>
                      <p className="text-muted-foreground">
                        A complete review of your claim by someone who didn't participate in the original decision. 
                        We strengthen your case with additional medical evidence and detailed documentation.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-card border rounded-lg p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent font-bold shrink-0">2</div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Administrative Hearing</h3>
                      <p className="text-muted-foreground mb-2">
                        <strong>Deadline:</strong> 60 days from reconsideration denial
                      </p>
                      <p className="text-muted-foreground">
                        Appear before an Administrative Law Judge (ALJ). This is your best chance to win—over 50% of 
                        hearings result in approval. We prepare you thoroughly, present medical expert testimony, and 
                        argue your case in person.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-card border rounded-lg p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent font-bold shrink-0">3</div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Appeals Council Review</h3>
                      <p className="text-muted-foreground mb-2">
                        <strong>Deadline:</strong> 60 days from ALJ decision
                      </p>
                      <p className="text-muted-foreground">
                        Request review by the Social Security Appeals Council. The Council can approve your claim, 
                        send it back for another hearing, or deny review. We present legal arguments highlighting 
                        errors in the ALJ's decision.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-card border rounded-lg p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent font-bold shrink-0">4</div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Federal Court Appeal</h3>
                      <p className="text-muted-foreground mb-2">
                        <strong>Deadline:</strong> 60 days from Appeals Council decision
                      </p>
                      <p className="text-muted-foreground">
                        File a lawsuit in U.S. District Court. A federal judge reviews whether Social Security 
                        followed the law and made legally supported findings. We handle complex federal litigation 
                        when necessary.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-display font-bold mb-6">How We Win SSDI Appeals</h2>
              <div className="space-y-4 text-muted-foreground">
                <p className="leading-relaxed">
                  <strong>Comprehensive Medical Evidence:</strong> We obtain updated medical records, doctor statements, 
                  diagnostic test results, and treatment notes that clearly demonstrate your disability.
                </p>
                <p className="leading-relaxed">
                  <strong>Expert Testimony:</strong> When needed, we work with medical and vocational experts who can 
                  testify about your limitations and inability to work.
                </p>
                <p className="leading-relaxed">
                  <strong>Detailed Preparation:</strong> Before hearings, we thoroughly prepare you for judge's questions, 
                  review your testimony, and ensure you understand what to expect.
                </p>
                <p className="leading-relaxed">
                  <strong>Persuasive Advocacy:</strong> We present compelling legal arguments, cross-examine vocational 
                  experts, and fight to expose weaknesses in Social Security's case against you.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-display font-bold mb-6">Don't Let a Denial Stop You</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Time is running out. Contact us today to appeal your SSDI denial before your deadline expires.
              </p>
              <Link to="/contact">
                <Button size="lg" variant="hero">
                  Start Your Appeal Now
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

export default SSDIAppeals;
