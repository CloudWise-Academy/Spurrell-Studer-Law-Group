import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, MapPin, DollarSign, Scale } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const successStories = [
  // Bankruptcy Success Stories
  {
    category: "Bankruptcy",
    city: "Johnson City",
    title: "Family Saves Home from Foreclosure",
    result: "$85,000 in Debt Eliminated",
    description: "Johnson City family facing foreclosure filed Chapter 13 bankruptcy. We helped them catch up on $12,000 in missed mortgage payments over 5 years while eliminating $85,000 in credit card and medical debt. They kept their home and got a fresh start.",
    icon: Trophy
  },
  {
    category: "Bankruptcy",
    city: "Bristol",
    title: "Small Business Owner Gets Fresh Start",
    result: "$120,000 in Debt Discharged",
    description: "Bristol small business owner overwhelmed by business debt filed Chapter 7. We eliminated $120,000 in credit card and supplier debts in just 4 months, allowing them to restart their business debt-free.",
    icon: Trophy
  },
  {
    category: "Bankruptcy",
    city: "Kingsport",
    title: "Medical Debt Relief After Surgery",
    result: "$150,000 Medical Debt Eliminated",
    description: "Kingsport resident faced $150,000 in medical bills after emergency surgery without insurance. Chapter 7 bankruptcy eliminated all medical debt, stopped collection calls, and gave them a clean slate.",
    icon: Trophy
  },
  // SSDI Success Stories
  {
    category: "Disability",
    city: "Johnson City",
    title: "Denied Twice, Won at Hearing",
    result: "$42,000 in Back Pay",
    description: "Johnson City client with chronic back pain was denied twice. We appealed to hearing level, presented comprehensive medical evidence, and won full benefits plus $42,000 in retroactive payments.",
    icon: Scale
  },
  {
    category: "Disability",
    city: "Bristol",
    title: "Mental Health Disability Approved",
    result: "$36,000 in Back Benefits",
    description: "Bristol resident with severe depression and anxiety was initially denied SSDI. We gathered detailed psychiatric records and testimony, winning approval at the hearing with $36,000 in back pay.",
    icon: Scale
  },
  {
    category: "Disability",
    city: "Kingsport",
    title: "Eastman Worker Wins After Denial",
    result: "$48,000 in Retroactive Benefits",
    description: "Former Eastman Chemical employee with degenerative disc disease was denied initially. We won at the administrative hearing, securing ongoing monthly benefits plus $48,000 in back pay.",
    icon: Scale
  },
  // Personal Injury Success Stories
  {
    category: "Personal Injury",
    city: "Johnson City",
    title: "Rear-End Collision on I-26",
    result: "$275,000 Settlement",
    description: "Client rear-ended by commercial truck on I-26 near Johnson City suffered herniated discs requiring surgery. Insurance initially offered $45,000. We fought and secured $275,000 settlement.",
    icon: DollarSign
  },
  {
    category: "Personal Injury",
    city: "Bristol",
    title: "Slip and Fall at Retail Store",
    result: "$185,000 Verdict",
    description: "Bristol resident slipped on unmarked wet floor at major retailer, fracturing hip. Store denied responsibility. We took the case to trial and won $185,000 jury verdict.",
    icon: DollarSign
  },
  {
    category: "Personal Injury",
    city: "Kingsport",
    title: "Workplace Injury - Third-Party Claim",
    result: "$320,000 Settlement",
    description: "Kingsport worker injured by defective equipment received workers' comp but we pursued third-party manufacturer liability. Secured $320,000 settlement in addition to workers' compensation benefits.",
    icon: DollarSign
  },
  {
    category: "Personal Injury",
    city: "Johnson City",
    title: "Wrongful Death - Drunk Driver",
    result: "$500,000 Settlement",
    description: "Johnson City family lost loved one to drunk driver. We pursued maximum policy limits and secured $500,000 settlement to help family with financial stability and justice.",
    icon: DollarSign
  },
];

const categories = ["All", "Bankruptcy", "Disability", "Personal Injury"];
const cities = ["All Cities", "Johnson City", "Bristol", "Kingsport"];

const SuccessStories = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedCity, setSelectedCity] = useState("All Cities");

  const filteredStories = successStories.filter(story => {
    const categoryMatch = selectedCategory === "All" || story.category === selectedCategory;
    const cityMatch = selectedCity === "All Cities" || story.city === selectedCity;
    return categoryMatch && cityMatch;
  });

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Success Stories & Case Results
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Real results for real people throughout the Tri-Cities
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-6xl mx-auto space-y-6">
              <div>
                <h3 className="text-center font-semibold mb-4">Filter by Practice Area</h3>
                <div className="flex flex-wrap justify-center gap-4">
                  {categories.map((category) => (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? "hero" : "outline"}
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-center font-semibold mb-4">Filter by Location</h3>
                <div className="flex flex-wrap justify-center gap-4">
                  {cities.map((city) => (
                    <Button
                      key={city}
                      variant={selectedCity === city ? "hero" : "outline"}
                      onClick={() => setSelectedCity(city)}
                      size="sm"
                    >
                      {city}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-6xl mx-auto">
              {filteredStories.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-8">
                  {filteredStories.map((story, idx) => (
                    <Card key={idx} className="p-8 hover-lift">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="p-3 rounded-lg bg-accent/10">
                          <story.icon className="h-6 w-6 text-accent" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-accent/10 text-accent">
                              {story.category}
                            </span>
                            <span className="flex items-center gap-1 text-sm text-muted-foreground">
                              <MapPin className="h-3 w-3" />
                              {story.city}
                            </span>
                          </div>
                          <h3 className="text-xl font-display font-bold mb-2">{story.title}</h3>
                          <p className="text-lg font-semibold text-accent mb-3">{story.result}</p>
                        </div>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">{story.description}</p>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-xl text-muted-foreground">
                    No results found for this filter combination. Try adjusting your selections.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <Card className="max-w-4xl mx-auto p-8 bg-accent/5 border-accent/20">
              <h2 className="text-3xl font-display font-bold mb-4 text-center">Important Disclaimer</h2>
              <p className="text-muted-foreground leading-relaxed text-center">
                These case results are provided for informational purposes only. Every case is unique, and past results 
                do not guarantee or predict future outcomes. The value of your case depends on many factors including the 
                severity of injuries, available insurance, liability issues, and specific facts. Schedule a free consultation 
                for a realistic assessment of your individual case.
              </p>
            </Card>
          </div>
        </section>

        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-display font-bold mb-6">Get Results Like These</h2>
              <p className="text-xl text-muted-foreground mb-8">
                We fight for maximum compensation and the best possible outcome for every client. Let us fight for you.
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

export default SuccessStories;
