import { Navigation } from "@/components/Navigation";
import { AttorneyTeam } from "@/components/AttorneyTeam";

const Attorneys = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-24" style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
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
      <footer className="py-4 text-center" style={{ background: '#1a5f7a', color: 'white' }}>
        <p className="mb-0">&copy; {new Date().getFullYear()} Spurrell, Studer & Ganger, PLLC. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default Attorneys;
