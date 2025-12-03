import { Navigation } from "@/components/Navigation";
import { PracticeAreaBanner } from "@/components/PracticeAreaBanner";
import { Button } from "@/components/ui/button";
import { Shield, Scale, Phone, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import "@/styles/practice-areas.css";

const CriminalDefense = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Banner */}
        <PracticeAreaBanner
          title="Criminal Defense"
          subtitle="We aggressively defend individuals charged with a wide range of state and federal crimes."
          backgroundImage="https://images.unsplash.com/photo-1589391886645-d51941baf7fb?auto=format&fit=crop&w=1600&q=80"
          icon={Shield}
        />

        {/* Overview Section */}
        <section className="content-section practice-area-bg">
          <div className="container px-4 mx-auto max-w-6xl relative z-10">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-4xl font-bold mb-6 text-gray-900">
                  Proven Success
                </h2>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  When you have been charged with a crime, experience and compassion matter. You are innocent unless proven guilty, and we have experience ensuring our clients get treated fairly by the government. We aggressively defend individuals charged with a wide range of state and federal crimes from the lowest misdemeanors to the most serious felonies.
                </p>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  We never make promises we can't keep but there is no doubt we passionately work for our clients and have a successful track record for negotiating plea deals and winning jury and bench trials.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Let us help you set the record straight.
                </p>
              </div>
              <div className="space-y-6">
                <div className="feature-box">
                  <div className="flex items-start gap-4">
                    <CheckCircle className="h-8 w-8 text-teal-700 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-xl mb-2 text-gray-900">Open Availability</h3>
                      <p className="text-gray-600">Emergency legal assistance when you need it most.</p>
                    </div>
                  </div>
                </div>
                <div className="feature-box">
                  <div className="flex items-start gap-4">
                    <Scale className="h-8 w-8 text-teal-700 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-xl mb-2 text-gray-900">Trial-Ready</h3>
                      <p className="text-gray-600">Proven courtroom experience defending your rights.</p>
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
            <h3 className="text-3xl font-bold mb-10 text-center text-white">Proven Success</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-5xl font-bold text-amber-200 mb-3">100+</div>
                <p className="text-gray-200 text-lg">Jury trials in civil and criminal cases</p>
              </div>
              <div className="text-center border-x border-white/20">
                <div className="text-5xl font-bold text-amber-200 mb-3">24/7</div>
                <p className="text-gray-200 text-lg">Emergency legal assistance available</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-amber-200 mb-3">Decades</div>
                <p className="text-gray-200 text-lg">Of combined legal experience</p>
              </div>
            </div>
          </div>
        </section>

        {/* Cases We Handle */}
        <section className="content-section section-light">
          <div className="container px-4 mx-auto max-w-6xl">
            <h2 className="text-4xl font-bold mb-12 text-center text-gray-900">
              Criminal Charges We Defend
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                "DUI/DWI",
                "Drug Offenses",
                "Assault & Battery",
                "Theft & Burglary",
                "Domestic Violence",
                "White Collar Crimes",
                "Sex Crimes",
                "Weapons Charges",
                "Juvenile Offenses"
              ].map((charge, index) => (
                <div key={index} className="practice-card">
                  <p className="font-bold text-lg text-gray-900">{charge}</p>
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
              Don't Face Criminal Charges Alone
            </h2>
            <p className="text-xl text-gray-700 mb-8">
              Time is critical. Contact us immediately for aggressive legal defense.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-6 text-lg font-semibold"
                asChild
              >
                <Link to="/contact">Get Legal Help Now</Link>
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

export default CriminalDefense;
