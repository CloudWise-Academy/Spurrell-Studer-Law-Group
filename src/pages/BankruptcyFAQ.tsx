import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const bankruptcyFAQs = [
  {
    q: "Will bankruptcy erase all my debts?",
    a: "Bankruptcy can eliminate most unsecured debts like credit cards, medical bills, personal loans, and collection accounts. However, certain debts typically cannot be discharged including most student loans, recent taxes, child support, alimony, court fines, and debts from fraud. We'll review your specific debts during your consultation to determine what can be eliminated."
  },
  {
    q: "Will I lose my house or car if I file bankruptcy?",
    a: "In most cases, no. Tennessee offers generous homestead and motor vehicle exemptions that protect equity in your primary residence and vehicle. Chapter 7 filers can keep exempt property. Chapter 13 allows you to keep all property while catching up on payments through your repayment plan. We'll analyze your situation to ensure your assets are protected."
  },
  {
    q: "How long does bankruptcy stay on my credit report?",
    a: "Chapter 7 bankruptcy remains on your credit report for 10 years from the filing date, while Chapter 13 stays for 7 years. However, many clients begin rebuilding their credit within 12-24 months and qualify for mortgages within 2-4 years after discharge. The impact lessens over time, and bankruptcy is often better for your credit than continuing to miss payments."
  },
  {
    q: "Can bankruptcy stop foreclosure on my home?",
    a: "Yes! Filing bankruptcy immediately triggers an 'automatic stay' that stops foreclosure proceedings. Chapter 13 is particularly effective because it allows you to catch up on missed mortgage payments over 3-5 years while keeping your home. Chapter 7 can provide temporary relief, but Chapter 13 offers a long-term solution for saving your home."
  },
  {
    q: "Do I qualify for Chapter 7 bankruptcy?",
    a: "Chapter 7 eligibility is primarily determined by the 'means test,' which compares your household income to Tennessee's median income for your family size. If your income is below the median, you generally qualify. If above, we analyze your expenses to determine eligibility. Most middle-class families qualify. We'll assess your eligibility for free during your consultation."
  },
  {
    q: "How much does bankruptcy cost?",
    a: "Chapter 7 bankruptcy typically costs $1,500-$2,500 in attorney fees plus a $338 court filing fee. Chapter 13 costs vary based on case complexity but generally range from $3,000-$4,000 in attorney fees plus $313 in filing fees. Attorney fees in Chapter 13 can usually be paid through your repayment plan. We offer payment plans for Chapter 7 cases."
  },
  {
    q: "How long does the bankruptcy process take?",
    a: "Chapter 7 bankruptcy typically takes 3-4 months from filing to discharge. Chapter 13 lasts 3-5 years depending on your income and repayment plan. However, the automatic stay protects you immediately upon filing, so you get relief from creditors right away."
  },
  {
    q: "What is the difference between Chapter 7 and Chapter 13?",
    a: "Chapter 7 is 'liquidation' bankruptcy that eliminates most unsecured debts in 3-4 months. It's faster but requires you to give up non-exempt assets. Chapter 13 is 'reorganization' bankruptcy with a 3-5 year repayment plan. It allows you to keep all property, catch up on missed payments, and is ideal for saving your home from foreclosure. The best choice depends on your specific situation."
  },
  {
    q: "Will my employer find out if I file bankruptcy?",
    a: "Bankruptcy is public record, but employers don't routinely check. Your employer will only be notified if: (1) they're listed as a creditor (e.g., for wage garnishment or debt owed to them), or (2) we need to redirect an active wage garnishment. Most people file bankruptcy without their employer ever knowing."
  },
  {
    q: "Can I file bankruptcy more than once?",
    a: "Yes, but there are time restrictions. You must wait 8 years between Chapter 7 discharges, 4 years between a Chapter 7 and Chapter 13, 2 years between Chapter 13 filings, and 6 years between Chapter 13 and Chapter 7 (with exceptions). Previous bankruptcies don't disqualify you, but timing matters."
  },
  {
    q: "What happens to my tax refund in bankruptcy?",
    a: "Tax refunds can be partially or fully protected depending on timing, exemptions available, and the chapter filed. In Chapter 7, refunds attributable to the year before filing may be property of the bankruptcy estate. In Chapter 13, refunds during your plan may need to be turned over to the trustee. We strategically time filings to maximize protection of refunds."
  },
  {
    q: "Can I keep my retirement accounts and 401(k)?",
    a: "Yes! Most retirement accounts including 401(k)s, IRAs, pensions, and 403(b)s are fully protected in bankruptcy under federal law. You won't lose your retirement savings by filing bankruptcy. However, it's important not to withdraw from retirement accounts to pay debts before filing—consult with us first."
  },
  {
    q: "What about bankruptcy vs. debt settlement or consolidation?",
    a: "Debt settlement and consolidation programs often cost more and take longer than bankruptcy, with no guarantee of success. They can hurt your credit just as much while leaving you vulnerable to lawsuits. Bankruptcy provides legal protection and a fresh start with predictable timelines and costs. It's often the faster, cheaper, and more certain solution."
  },
  {
    q: "Will bankruptcy stop wage garnishment?",
    a: "Yes! Filing bankruptcy immediately stops wage garnishment through the automatic stay. In Chapter 7, garnishment stops and the debt is usually discharged. In Chapter 13, garnishment stops and you repay the debt through your repayment plan. You'll start receiving your full paycheck again right away."
  },
  {
    q: "Can I file bankruptcy without my spouse?",
    a: "Yes, married individuals can file bankruptcy alone. However, if you live in Tennessee and have joint debts, your spouse may still be liable for those debts after your discharge. We'll analyze whether joint filing or individual filing makes more sense for your family's financial situation."
  }
];

const BankruptcyFAQ = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Bankruptcy FAQ
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Get answers to the most common bankruptcy questions
              </p>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto">
              <Accordion type="single" collapsible className="space-y-4">
                {bankruptcyFAQs.map((item, idx) => (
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
                Every bankruptcy case is unique. Get personalized answers in a free consultation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact">
                  <Button size="lg" variant="hero">
                    Schedule Free Consultation
                  </Button>
                </Link>
                <Link to="/bankruptcy">
                  <Button size="lg" variant="outline">
                    Learn More About Bankruptcy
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

export default BankruptcyFAQ;
