import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { PracticeAreas } from "@/components/PracticeAreas";
import { AttorneyTeam } from "@/components/AttorneyTeam";
import { Testimonials } from "@/components/Testimonials";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { SupportChatbot } from "@/components/SupportChatbot";

const Index = () => {
  return (
    <div className="min-h-screen">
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
      <SupportChatbot />
    </div>
  );
};

export default Index;
