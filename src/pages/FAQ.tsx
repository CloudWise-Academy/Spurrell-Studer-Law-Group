import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { FAQSchema } from "@/components/SchemaMarkup";

const faqCategories = [
  {
    category: "Bankruptcy",
    questions: [
      {
        q: "Will bankruptcy erase all my debts?",
        a: "Bankruptcy can eliminate most unsecured debts like credit cards and medical bills. However, certain debts like student loans, recent taxes, and child support typically cannot be discharged. We'll review your specific situation during your consultation."
      },
      {
        q: "How long does bankruptcy stay on my credit report?",
        a: "Chapter 7 bankruptcy remains on your credit report for 10 years, while Chapter 13 stays for 7 years. However, many clients begin rebuilding their credit within 12-24 months after filing."
      },
      {
        q: "Will I lose my home if I file for bankruptcy?",
        a: "Not necessarily. Tennessee offers homestead exemptions that protect equity in your primary residence. Chapter 13 bankruptcy can also help you catch up on missed mortgage payments and keep your home."
      }
    ]
  },
  {
    category: "SSDI / Disability",
    questions: [
      {
        q: "What should I do if my SSDI claim is denied?",
        a: "Don't give up. Most initial applications are denied. You have 60 days to file an appeal. Our attorneys can help strengthen your case with additional medical evidence and expert testimony."
      },
      {
        q: "How long does the SSDI application process take?",
        a: "Initial applications typically take 3-5 months. If denied and you need to appeal, the process can take 12-24 months or longer. Having experienced legal representation can help expedite the process."
      },
      {
        q: "What's the difference between SSDI and SSI?",
        a: "SSDI is based on your work history and payroll tax contributions. SSI is need-based and doesn't require work history. You may qualify for one or both programs."
      }
    ]
  },
  {
    category: "Personal Injury",
    questions: [
      {
        q: "What should I do immediately after a car accident?",
        a: "Seek medical attention first, even if injuries seem minor. Document the scene with photos, exchange information with other drivers, and contact the police. Then call us as soon as possible to protect your rights."
      },
      {
        q: "How long do I have to file a personal injury claim in Tennessee?",
        a: "Tennessee's statute of limitations for personal injury claims is generally one year from the date of injury. It's crucial to consult an attorney as soon as possible to preserve your rights."
      },
      {
        q: "How much is my injury case worth?",
        a: "Case value depends on many factors: severity of injuries, medical expenses, lost wages, pain and suffering, and long-term impacts. We'll provide a realistic assessment during your free consultation."
      }
    ]
  },
  {
    category: "General",
    questions: [
      {
        q: "Do you offer free consultations?",
        a: "Yes! We offer free, no-obligation consultations for all practice areas. This allows us to understand your situation and explain your options without any financial commitment."
      },
      {
        q: "How much do your services cost?",
        a: "Fees vary by case type. Personal injury cases are handled on contingency (no fee unless we win). Bankruptcy and SSDI cases have flat fees or hourly rates. We'll discuss all costs upfront during your consultation."
      },
      {
        q: "Do you serve areas outside Johnson City?",
        a: "Absolutely. We serve the entire Tri-Cities region including Johnson City, Bristol, Kingsport, and surrounding areas in Tennessee and Virginia."
      }
    ]
  }
];

const FAQ = () => {
  const allFAQs = faqCategories.flatMap(cat => 
    cat.questions.map(q => ({ question: q.q, answer: q.a }))
  );

  return (
    <div className="min-h-screen">
      <FAQSchema faqs={allFAQs} />
      <Navigation />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Frequently Asked Questions
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Find answers to common questions about our legal services
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Content */}
        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto space-y-12">
              {faqCategories.map((category, idx) => (
                <div key={idx}>
                  <h2 className="text-3xl font-display font-bold mb-6">{category.category}</h2>
                  <Accordion type="single" collapsible className="space-y-4">
                    {category.questions.map((item, qIdx) => (
                      <AccordionItem key={qIdx} value={`${idx}-${qIdx}`} className="border rounded-lg px-6">
                        <AccordionTrigger className="text-left font-semibold">
                          {item.q}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                          {item.a}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-display font-bold mb-6">Still Have Questions?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                We're here to help. Schedule a free consultation to discuss your specific situation.
              </p>
              <Link to="/contact">
                <Button size="lg" variant="hero">
                  Get Your Free Consultation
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

export default FAQ;
