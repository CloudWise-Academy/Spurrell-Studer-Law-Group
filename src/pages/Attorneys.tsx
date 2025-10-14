import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { AttorneyTeam } from "@/components/AttorneyTeam";

const Attorneys = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Meet Our Attorneys
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Experienced legal professionals dedicated to serving the Tri-Cities community
              </p>
            </div>
          </div>
        </section>

        {/* Attorney Team */}
        <AttorneyTeam />
      </main>
      <Footer />
    </div>
  );
};

export default Attorneys;
