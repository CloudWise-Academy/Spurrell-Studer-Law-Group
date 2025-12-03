import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Scale, Award, Users, Clock } from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-24" style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6" style={{ color: '#1a5f7a' }}>
                About Spurrell & Studer Law Group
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
                    Spurrell & Studer Law Group, PLLC, represents a unique blend of experience and fresh perspective in the Tri-Cities legal community. Founded by attorney Donald E. Spurrell, who has practiced law in the area since 1987, the firm has deep roots in East Tennessee and an unparalleled understanding of local courts and legal procedures.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Don Spurrell's extensive career includes graduation from the National Criminal Defense College, capital case qualification, and over a hundred jury trials spanning both civil and criminal matters in state and federal courts. His decades of experience handling everything from serious injury and wrongful death cases to complex criminal defense have established him as a formidable advocate in the courtroom.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    In 2017, the firm evolved into a father-daughter partnership when Grace E. Studer, a magna cum laude graduate of Charleston School of Law, joined her father to bring high-quality legal services to their hometown. Grace brings her own impressive credentials, including her role as Associate Managing Editor of the Charleston Law Review and experience defending clients in Washington State. Together, they combine Don's decades of trial experience with Grace's fresh perspective and dedication to client service, creating a dynamic team that handles complex cases with both compassion and aggressive advocacy.
                  </p>
                </div>
              </div>

              <div className="mb-16">
                <h2 className="text-4xl font-display font-bold mb-6">Our Mission</h2>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  To provide accessible, compassionate, and effective legal representation with honest communication and unwavering dedication to results. We bring fire power for the toughest cases, working passionately for our clients whether battling insurance companies for fair settlements, defending constitutional rights in criminal matters, navigating complex family law issues, or holding government officials accountable for abuse and neglect. We are selective about the cases we take, but when we commit to your case, you get experienced trial attorneys who are ready to fight for justice.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-24" style={{ background: '#f5f5f5' }}>
          <div className="container px-4 mx-auto">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl font-display font-bold text-center mb-16">Why Choose Spurrell & Studer Law Group</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="inline-flex p-6 rounded-2xl mb-6" style={{ backgroundColor: 'rgba(212, 197, 185, 0.2)' }}>
                    <Scale className="h-12 w-12" style={{ color: '#2d8a9e' }} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Deep Local Expertise</h3>
                  <p className="text-muted-foreground">
                    Practicing in the Tri-Cities since 1987. We know the courts, judges, and procedures—and we work efficiently.
                  </p>
                </div>
                <div className="text-center">
                  <div className="inline-flex p-6 rounded-2xl mb-6" style={{ backgroundColor: 'rgba(212, 197, 185, 0.2)' }}>
                    <Award className="h-12 w-12" style={{ color: '#2d8a9e' }} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Proven Trial Experience</h3>
                  <p className="text-muted-foreground">
                    Over 100 jury trials and thousands of cases handled. Experienced in both state and federal courts.
                  </p>
                </div>
                <div className="text-center">
                  <div className="inline-flex p-6 rounded-2xl mb-6" style={{ backgroundColor: 'rgba(212, 197, 185, 0.2)' }}>
                    <Users className="h-12 w-12" style={{ color: '#2d8a9e' }} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Compassionate & Aggressive</h3>
                  <p className="text-muted-foreground">
                    We combine compassion with fierce advocacy. Honest assessments and passionate representation.
                  </p>
                </div>
                <div className="text-center">
                  <div className="inline-flex p-6 rounded-2xl mb-6" style={{ backgroundColor: 'rgba(212, 197, 185, 0.2)' }}>
                    <Clock className="h-12 w-12" style={{ color: '#2d8a9e' }} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Available When Needed</h3>
                  <p className="text-muted-foreground">
                    We know emergencies happen. Available to assist on short notice when you need us most.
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
                Schedule your consultation today and let us help you navigate your legal challenges.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact">
                  <Button size="lg" variant="hero">
                    Consultation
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
      <footer className="py-4 text-center" style={{ background: '#1a5f7a', color: 'white' }}>
        <p className="mb-0">&copy; {new Date().getFullYear()} Spurrell, Studer & Ganger, PLLC. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default About;
