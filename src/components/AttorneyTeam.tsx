import { Card } from "@/components/ui/card";
import attorney1 from "@/assets/attorney-1.jpg";
import attorney2 from "@/assets/attorney-2.jpg";
import attorney3 from "@/assets/attorney-3.jpg";

const attorneys = [
  {
    name: "Michael Reynolds",
    title: "Senior Partner",
    specialization: "Personal Injury & Medical Malpractice",
    image: attorney1,
    bio: "25+ years of trial experience with over $30M recovered for clients. Known for keeping clients informed throughout complex cases.",
  },
  {
    name: "Sarah Mitchell",
    title: "Partner",
    specialization: "Family Law & Estate Planning",
    image: attorney2,
    bio: "Certified family law specialist with compassionate, results-driven approach. Returns all calls within 24 hours.",
  },
  {
    name: "Robert Harrison",
    title: "Partner",
    specialization: "Criminal Defense & Business Law",
    image: attorney3,
    bio: "Former prosecutor with 30 years defending clients' rights and freedoms. Honest case assessments and strategic communication.",
  },
];

export const AttorneyTeam = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Meet Our Team</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Experienced attorneys dedicated to achieving the best outcomes for our clients
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {attorneys.map((attorney, index) => (
            <Card 
              key={index}
              className="overflow-hidden hover-lift border-border/50"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-square overflow-hidden">
                <img 
                  src={attorney.image} 
                  alt={`${attorney.name} - ${attorney.title}`}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-1">{attorney.name}</h3>
                <p className="text-accent font-medium mb-2">{attorney.title}</p>
                <p className="text-sm text-muted-foreground mb-4">{attorney.specialization}</p>
                <p className="text-foreground/80 leading-relaxed">{attorney.bio}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
