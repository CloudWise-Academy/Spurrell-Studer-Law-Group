import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ContactSection } from "@/components/ContactSection";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-32 bg-gradient-to-br from-primary/10 via-accent/5 to-background overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(var(--primary-rgb),0.1),transparent_50%)]"></div>
          <div className="container px-4 mx-auto relative">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">
                Let's Talk About Your Case
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                Free consultation • Fast response • No commitment required
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
