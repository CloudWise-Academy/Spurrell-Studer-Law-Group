import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const disabilityFAQs = [
  {
    q: "What should I do if my SSDI claim is denied?",
    a: "Don't give up! Most initial claims are denied. You have 60 days from receiving your denial notice to file an appeal. Contact us immediately—we'll review your denial, identify weaknesses in the original application, gather additional evidence, and fight for approval at every appeal level. The success rate increases significantly with legal representation, especially at the hearing stage."
  },
  {
    q: "How long does the SSDI application process take in Tennessee?",
    a: "Initial applications typically take 3-5 months for a decision. If your claim is denied and you appeal, the process takes longer: reconsideration adds 2-4 months, and waiting for an administrative hearing can take 12-24 months depending on the hearing office's backlog. Having an experienced attorney speeds up the process and improves your chances at each stage."
  },
  {
    q: "What's the difference between SSDI and SSI?",
    a: "SSDI (Social Security Disability Insurance) is for workers who paid into Social Security through payroll taxes and have sufficient work credits. Benefits are based on your earnings history. SSI (Supplemental Security Income) is need-based and doesn't require work history, but has strict income and asset limits. Some people qualify for both programs. We'll determine which programs you're eligible for."
  },
  {
    q: "Do I need a lawyer for my SSDI case?",
    a: "While you can apply without a lawyer, representation dramatically increases your approval chances—especially at the hearing stage, where over 50% of represented claimants win compared to less than 20% for unrepresented claimants. Attorneys know how to present medical evidence, cross-examine vocational experts, and argue legal points that judges find persuasive."
  },
  {
    q: "How much does an SSDI attorney cost?",
    a: "SSDI attorneys work on contingency—we only get paid if you win. Fees are capped by federal law at 25% of your past-due benefits, up to a maximum of $7,200 (as of 2024). If you don't win, you pay nothing. There's zero financial risk in hiring experienced representation."
  },
  {
    q: "What medical conditions qualify for SSDI?",
    a: "Social Security maintains a 'Blue Book' listing of impairments that automatically qualify. Common qualifying conditions include: severe back/spine disorders, arthritis, heart disease, cancer, diabetes complications, chronic pain, depression, anxiety, PTSD, bipolar disorder, neurological disorders (MS, Parkinson's, epilepsy), COPD, kidney disease, and many others. Even if your condition isn't listed, you may still qualify based on how it limits your ability to work."
  },
  {
    q: "Can I work while receiving SSDI benefits?",
    a: "Limited work is allowed under SSDI's 'trial work period' and 'substantial gainful activity' (SGA) rules. In 2024, earning over $1,550/month (or $2,590 for blind individuals) typically qualifies as SGA and could jeopardize benefits. However, SSDI offers work incentives allowing you to test your ability to work without immediately losing benefits. We'll explain these complex rules during your consultation."
  },
  {
    q: "How far back can I receive SSDI benefits?",
    a: "Back pay begins after a mandatory 5-month waiting period from your 'established onset date' (when your disability began). You can receive up to 12 months of retroactive benefits before your application date. For example, if you applied in January 2024 but became disabled in January 2023, you could receive benefits starting June 2023 (5 months after onset), giving you nearly 7 months of back pay."
  },
  {
    q: "What happens at an SSDI hearing?",
    a: "SSDI hearings are informal proceedings before an Administrative Law Judge (ALJ), typically lasting 30-60 minutes. You'll testify about your medical conditions, daily limitations, work history, and treatment. A vocational expert may testify about jobs you could or couldn't perform. We thoroughly prepare you beforehand, accompany you to the hearing, question witnesses, and present legal arguments. Most clients find hearings less stressful than expected."
  },
  {
    q: "Can I get SSDI for mental health conditions?",
    a: "Absolutely. Mental health conditions like depression, anxiety, PTSD, bipolar disorder, and schizophrenia frequently qualify for SSDI. Social Security evaluates how your mental illness affects your ability to concentrate, interact with others, maintain regular attendance, handle stress, and complete tasks. Medical records from psychiatrists, therapists, and mental health treatment facilities are crucial evidence."
  },
  {
    q: "What if I don't have recent medical treatment?",
    a: "Lack of recent treatment is a common reason for denial. Social Security expects you to seek reasonable medical care for your condition. If you haven't seen doctors recently due to financial reasons, lack of insurance, or because treatment hasn't helped, we need to document and explain this. We can also help you obtain current medical evaluations to strengthen your case."
  },
  {
    q: "Will my SSDI benefits continue forever?",
    a: "Not necessarily. Social Security periodically reviews cases through 'continuing disability reviews' (CDRs). If your condition is expected to improve, reviews occur more frequently. If improvement is unlikely, reviews happen less often—sometimes only every 5-7 years. Medical improvement reviews evaluate whether your condition has improved enough to allow you to return to work. We can represent you if your benefits are threatened during a CDR."
  }
];

const DisabilityFAQ = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                SSDI / Disability FAQ
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Answers to common questions about Social Security Disability benefits
              </p>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto">
              <Accordion type="single" collapsible className="space-y-4">
                {disabilityFAQs.map((item, idx) => (
                  <AccordionItem key={idx} value={`item-${idx}`} className="border rounded-lg px-6">
                    <AccordionTrigger className="text-left font-semibold hover:text-accent">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-display font-bold mb-6">Still Have Questions?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Every disability case is unique. Get personalized answers in a free consultation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact">
                  <Button size="lg" variant="hero">
                    Schedule Free Consultation
                  </Button>
                </Link>
                <Link to="/disability">
                  <Button size="lg" variant="outline">
                    Learn More About SSDI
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

export default DisabilityFAQ;
