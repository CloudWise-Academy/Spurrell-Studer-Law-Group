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
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Get in Touch
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Schedule your free consultation today. We're here to help.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info */}
        <section className="py-16 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="inline-flex p-4 rounded-xl bg-accent/10 mb-4">
                  <Phone className="h-8 w-8 text-accent" />
                </div>
                <h3 className="font-semibold mb-2">Phone</h3>
                <p className="text-muted-foreground">(423) 555-0123</p>
              </div>
              <div className="text-center">
                <div className="inline-flex p-4 rounded-xl bg-accent/10 mb-4">
                  <Mail className="h-8 w-8 text-accent" />
                </div>
                <h3 className="font-semibold mb-2">Email</h3>
                <p className="text-muted-foreground">info@premierlaw.com</p>
              </div>
              <div className="text-center">
                <div className="inline-flex p-4 rounded-xl bg-accent/10 mb-4">
                  <MapPin className="h-8 w-8 text-accent" />
                </div>
                <h3 className="font-semibold mb-2">Address</h3>
                <p className="text-muted-foreground">123 Main St, Johnson City, TN 37601</p>
              </div>
              <div className="text-center">
                <div className="inline-flex p-4 rounded-xl bg-accent/10 mb-4">
                  <Clock className="h-8 w-8 text-accent" />
                </div>
                <h3 className="font-semibold mb-2">Hours</h3>
                <p className="text-muted-foreground">Mon-Fri: 9AM-5PM</p>
              </div>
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
