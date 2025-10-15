import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Scale, Award, Users, Clock } from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                About Premier Law
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Serving the Tri-Cities with integrity, expertise, and unwavering dedication to justice
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Story */}
        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto">
              <div className="mb-16">
                <h2 className="text-4xl font-display font-bold mb-6">Our Story</h2>
                <div className="prose prose-lg max-w-none">
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Founded in 2010, Premier Law began with a simple mission: to provide exceptional legal representation 
                    to individuals and families throughout Johnson City, Bristol, Kingsport, and the greater Tri-Cities area. 
                    What started as a small practice has grown into one of the region's most trusted law firms.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Over the years, we've helped thousands of clients navigate complex legal challenges—from bankruptcy and 
                    disability claims to personal injury cases. Our success is built on a foundation of personalized attention, 
                    deep local knowledge, and a genuine commitment to our clients' well-being.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Today, our team of experienced attorneys continues to uphold the values that define us: integrity, 
                    compassion, and relentless advocacy for those who need it most.
                  </p>
                </div>
              </div>

              <div className="mb-16">
                <h2 className="text-4xl font-display font-bold mb-6">Our Mission</h2>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  To provide accessible, compassionate, and effective legal solutions with fast response times, 
                  honest communication, and unwavering dedication to results that empower our clients 
                  to overcome their challenges and move forward with confidence.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl font-display font-bold text-center mb-16">Why Choose Premier Law</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="inline-flex p-6 rounded-2xl bg-accent/10 mb-6">
                    <Scale className="h-12 w-12 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Deep Local Expertise</h3>
                  <p className="text-muted-foreground">
                    15+ years serving the Tri-Cities. We know the courts, judges, and procedures—and we work efficiently.
                  </p>
                </div>
                <div className="text-center">
                  <div className="inline-flex p-6 rounded-2xl bg-accent/10 mb-6">
                    <Award className="h-12 w-12 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Proven Results</h3>
                  <p className="text-muted-foreground">
                    $50M+ recovered for clients. Thousands of successful cases. Compassionate service, aggressive advocacy.
                  </p>
                </div>
                <div className="text-center">
                  <div className="inline-flex p-6 rounded-2xl bg-accent/10 mb-6">
                    <Users className="h-12 w-12 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Clear, Honest Communication</h3>
                  <p className="text-muted-foreground">
                    Regular updates, honest case assessments, and realistic expectations. You'll never be left in the dark.
                  </p>
                </div>
                <div className="text-center">
                  <div className="inline-flex p-6 rounded-2xl bg-accent/10 mb-6">
                    <Clock className="h-12 w-12 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Fast Response Times</h3>
                  <p className="text-muted-foreground">
                    We respond within 1 hour during business hours. Quick action on your case—because time matters.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-display font-bold mb-6">Ready to Get Started?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Schedule your free consultation today and let us help you navigate your legal challenges.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact">
                  <Button size="lg" variant="hero">
                    Free Consultation
                  </Button>
                </Link>
                <Link to="/attorneys">
                  <Button size="lg" variant="outline">
                    Meet Our Team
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

export default About;
