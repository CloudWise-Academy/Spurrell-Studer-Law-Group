import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { PracticeAreas } from "@/components/PracticeAreas";
import { AttorneyTeam } from "@/components/AttorneyTeam";
import { Testimonials } from "@/components/Testimonials";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { OrganizationSchema } from "@/components/SchemaMarkup";

const Index = () => {
  return (
    <div className="min-h-screen">
      <OrganizationSchema type="localBusiness" />
      <Navigation />
      <main>
        <Hero />
        <section id="practice-areas">
          <PracticeAreas />
        </section>
        <section id="attorneys">
          <AttorneyTeam />
        </section>
        <section id="testimonials">
          <Testimonials />
        </section>
        <section id="contact">
          <ContactSection />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
