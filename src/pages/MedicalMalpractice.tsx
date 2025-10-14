import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, AlertCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const MedicalMalpractice = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="relative py-32 bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <div className="inline-flex p-4 mb-6 rounded-2xl bg-primary/10">
                <Heart className="h-12 w-12 text-primary" />
              </div>
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Medical Malpractice
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Holding healthcare providers accountable for negligent care
              </p>
              <div className="flex gap-4 justify-center">
                <Button size="xl" asChild>
                  <Link to="/contact#contact">Free Case Review</Link>
                </Button>
                <Button size="xl" variant="outline" asChild>
                  <Link to="/">Back to Home</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Overview Section */}
        <section className="py-24">
          <div className="container px-4 mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-4xl font-display font-bold mb-6">
                  Justice for Medical Negligence
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  When healthcare providers fail to meet accepted standards of care, the results can be devastating. Medical malpractice cases require extensive medical knowledge and legal expertise to successfully navigate.
                </p>
                <p className="text-lg text-muted-foreground">
                  Our attorneys work with leading medical experts to build compelling cases that hold negligent healthcare providers accountable and secure maximum compensation for your injuries.
                </p>
              </div>
              <div className="space-y-4">
                <Card className="p-6 bg-gradient-subtle">
                  <div className="flex items-center gap-4">
                    <AlertCircle className="h-8 w-8 text-primary" />
                    <div>
                      <h3 className="font-semibold text-lg">Expert Network</h3>
                      <p className="text-muted-foreground">Top medical consultants</p>
                    </div>
                  </div>
                </Card>
                <Card className="p-6 bg-gradient-subtle">
                  <div className="flex items-center gap-4">
                    <Heart className="h-8 w-8 text-primary" />
                    <div>
                      <h3 className="font-semibold text-lg">Proven Results</h3>
                      <p className="text-muted-foreground">Millions recovered</p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Cases We Handle */}
            <div>
              <h2 className="text-4xl font-display font-bold mb-12 text-center">
                Medical Malpractice Cases
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  "Surgical Errors",
                  "Misdiagnosis/Delayed Diagnosis",
                  "Birth Injuries",
                  "Medication Errors",
                  "Anesthesia Mistakes",
                  "Hospital Negligence",
                  "Emergency Room Errors",
                  "Nursing Home Abuse",
                  "Dental Malpractice"
                ].map((caseType, index) => (
                  <Card key={index} className="p-6 hover-lift border-border/50">
                    <p className="font-semibold">{caseType}</p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="contact" className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto max-w-4xl text-center">
            <Phone className="h-16 w-16 text-primary mx-auto mb-6" />
            <h2 className="text-4xl font-display font-bold mb-6">
              Injured by Medical Negligence?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Get a free evaluation of your medical malpractice case today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" asChild>
                <Link to="/contact#contact">Request Free Review</Link>
              </Button>
              <Button size="xl" variant="outline" asChild>
                <a href="tel:+14235551234">(423) 555-1234</a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default MedicalMalpractice;
