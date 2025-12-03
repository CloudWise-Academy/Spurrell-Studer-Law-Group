import { Navigation } from "@/components/Navigation";
import { PracticeAreaBanner } from "@/components/PracticeAreaBanner";
import { Button } from "@/components/ui/button";
import { Users, Heart, Phone, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import "@/styles/practice-areas.css";

const FamilyLaw = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Banner */}
        <PracticeAreaBanner
          title="Divorce & Family Law"
          subtitle="We handle everything from establishing paternity and child support to complex divorces."
          backgroundImage="https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1600&q=80"
          icon={Heart}
        />

        {/* Overview Section */}
        <section className="content-section practice-area-bg">
          <div className="container px-4 mx-auto max-w-6xl relative z-10">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-4xl font-bold mb-6 text-gray-900">
                  Get the Right Help for You
                </h2>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  We understand family law issues are some of the most difficult to navigate because they are complex and emotional. We pride ourselves on being compassionate, knowledgeable, accessible, and aggressive when needed.
                </p>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  We handle everything from establishing paternity and child support to complex divorces, alimony, termination proceedings and adoption.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  We know emergent situations happen frequently with children and we are available and are ready to assist on short notice.
                </p>
              </div>
              <div className="space-y-6">
                <div className="feature-box">
                  <div className="flex items-start gap-4">
                    <CheckCircle className="h-8 w-8 text-teal-700 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-xl mb-2 text-gray-900">Child-Focused</h3>
                      <p className="text-gray-600">Best interests of children always come first in our approach.</p>
                    </div>
                  </div>
                </div>
                <div className="feature-box">
                  <div className="flex items-start gap-4">
                    <Users className="h-8 w-8 text-teal-700 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-xl mb-2 text-gray-900">Mediation & Litigation</h3>
                      <p className="text-gray-600">Flexible resolution approaches tailored to your situation.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats-section py-16 relative z-10">
          <div className="container px-4 mx-auto max-w-6xl relative z-10">
            <h3 className="text-3xl font-bold mb-10 text-center text-white">Compassionate & Effective</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-5xl font-bold text-amber-200 mb-3">Caring</div>
                <p className="text-gray-200 text-lg">Strong but compassionate approach</p>
              </div>
              <div className="text-center border-x border-white/20">
                <div className="text-5xl font-bold text-amber-200 mb-3">Available</div>
                <p className="text-gray-200 text-lg">Ready to assist on short notice</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-amber-200 mb-3">Dedicated</div>
                <p className="text-gray-200 text-lg">Known for dedication to clients</p>
              </div>
            </div>
          </div>
        </section>

        {/* Cases We Handle */}
        <section className="content-section section-light">
          <div className="container px-4 mx-auto max-w-6xl">
            <h2 className="text-4xl font-bold mb-12 text-center text-gray-900">
              Our Family Law Services
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                "Divorce & Separation",
                "Child Custody & Visitation",
                "Child Support",
                "Spousal Support/Alimony",
                "Property Division",
                "Prenuptial Agreements",
                "Adoption",
                "Domestic Violence Protection",
                "Paternity Matters"
              ].map((service, index) => (
                <div key={index} className="practice-card">
                  <p className="font-bold text-lg text-gray-900">{service}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="contact" className="section-accent py-20 relative z-10">
          <div className="container px-4 mx-auto max-w-4xl text-center relative z-10">
            <Phone className="h-16 w-16 text-teal-700 mx-auto mb-6" />
            <h2 className="text-4xl font-bold mb-6 text-gray-900">
              Schedule Your Confidential Consultation
            </h2>
            <p className="text-xl text-gray-700 mb-8">
              Let's discuss your family law matter in a private, supportive environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-6 text-lg font-semibold"
                asChild
              >
                <Link to="/contact">Contact Us Today</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-8 py-6 text-lg font-semibold"
                asChild
              >
                <a href="tel:423-926-9421">(423) 926-9421</a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      {/* FOOTER */}
      <footer className="py-4 text-center" style={{ background: '#1a5f7a', color: 'white' }}>
        <p className="mb-0">&copy; {new Date().getFullYear()} Spurrell, Studer & Ganger, PLLC. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default FamilyLaw;
