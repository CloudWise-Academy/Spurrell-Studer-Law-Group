import { Navigation } from "@/components/Navigation";
import { ContactSection } from "@/components/ContactSection";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="relative py-32 overflow-hidden" style={{ background: 'linear-gradient(135deg, rgba(26, 95, 122, 0.08) 0%, rgba(45, 138, 158, 0.05) 100%)' }}>
          <div className="container px-4 mx-auto relative">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <h1 className="text-5xl md:text-7xl font-display font-bold mb-6" style={{ color: '#1a5f7a' }}>
                Let's Talk About Your Case
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                Fast response • No commitment required
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <ContactSection />
      </main>
      <footer className="py-4 text-center" style={{ background: '#1a5f7a', color: 'white' }}>
        <p className="mb-0">&copy; {new Date().getFullYear()} Spurrell, Studer & Ganger, PLLC. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default Contact;
