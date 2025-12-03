import { Navigation } from "@/components/Navigation";
import { PracticeAreaBanner } from "@/components/PracticeAreaBanner";
import { Button } from "@/components/ui/button";
import { Scale, FileText, Phone, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import "@/styles/practice-areas.css";

const PersonalInjury = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Banner */}
        <PracticeAreaBanner
          title="Personal Injury Law"
          subtitle="We know how to battle with insurance companies to get you the highest settlement possible."
          backgroundImage="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1600&q=80"
          icon={Scale}
        />

        {/* Overview Section */}
        <section className="content-section practice-area-bg">
          <div className="container px-4 mx-auto max-w-6xl relative z-10">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-4xl font-bold mb-6 text-gray-900">
                  Get a Fair Settlement
                </h2>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  Money certainly can't fix everything but it can often help make a bad situation better. If you have been injured, negotiating with the at-fault party may seem simple enough but it can be a complex and frustrating process without an attorney. Insurance companies may try to convince you to accept a lowball offer or refuse to compensate you at all. We know how to battle with insurance companies to get you the highest settlement possible and reduce medical expenses to put the most money in your pocket possible. We never charge a penny for accident or injury consultations and we are compensated only if and when you win.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  We handle everything from simple car accident cases to complex medical malpractice suits. Let us help you redress a wrong.
                </p>
              </div>
              <div className="space-y-6">
                <div className="feature-box">
                  <div className="flex items-start gap-4">
                    <FileText className="h-8 w-8 text-teal-700 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-xl mb-2 text-gray-900">Proven Results</h3>
                      <p className="text-gray-600">Millions recovered for our clients over the years through settlements and verdicts.</p>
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
            <h3 className="text-3xl font-bold mb-10 text-center text-white">Why Personal Injury Clients Trust Us</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-5xl font-bold text-amber-200 mb-3">Fast</div>
                <p className="text-gray-200 text-lg">Quick response time during business hours</p>
              </div>
              <div className="text-center border-x border-white/20">
                <div className="text-5xl font-bold text-amber-200 mb-3">Weekly</div>
                <p className="text-gray-200 text-lg">Regular case updates—you're never left wondering</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-amber-200 mb-3">100%</div>
                <p className="text-gray-200 text-lg">Honest case assessments from day one</p>
              </div>
            </div>
          </div>
        </section>

        {/* Cases We Handle */}
        <section className="content-section section-light">
          <div className="container px-4 mx-auto max-w-6xl">
            <h2 className="text-4xl font-bold mb-12 text-center text-gray-900">
              Cases We Handle
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Link to="/personal-injury/auto-accidents">
                <div className="practice-card h-full cursor-pointer">
                  <h3 className="font-bold text-xl mb-2 text-gray-900">Auto Accidents</h3>
                  <p className="text-gray-600">Car, truck, and motorcycle crashes</p>
                </div>
              </Link>
              <Link to="/personal-injury/slip-and-fall">
                <div className="practice-card h-full cursor-pointer">
                  <h3 className="font-bold text-xl mb-2 text-gray-900">Slip & Fall</h3>
                  <p className="text-gray-600">Premises liability claims</p>
                </div>
              </Link>
              <Link to="/personal-injury/workplace-injuries">
                <div className="practice-card h-full cursor-pointer">
                  <h3 className="font-bold text-xl mb-2 text-gray-900">Workplace Injuries</h3>
                  <p className="text-gray-600">Workers' comp and third-party claims</p>
                </div>
              </Link>
              <Link to="/personal-injury/wrongful-death">
                <div className="practice-card h-full cursor-pointer">
                  <h3 className="font-bold text-xl mb-2 text-gray-900">Wrongful Death</h3>
                  <p className="text-gray-600">Justice for families</p>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="contact" className="section-accent py-20 relative z-10">
          <div className="container px-4 mx-auto max-w-4xl text-center relative z-10">
            <Phone className="h-16 w-16 text-teal-700 mx-auto mb-6" />
            <h2 className="text-4xl font-bold mb-6 text-gray-900">
              Get Your Case Evaluation
            </h2>
            <p className="text-xl text-gray-700 mb-8">
              Don't wait. Contact us today for a, no-obligation consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-6 text-lg font-semibold"
                asChild
              >
                <Link to="/contact">Schedule Consultation</Link>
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

export default PersonalInjury;
