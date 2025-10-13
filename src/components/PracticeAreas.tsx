import { Card } from "@/components/ui/card";
import { Scale, Users, Car, Home, Briefcase, Heart } from "lucide-react";

const practiceAreas = [
  {
    icon: Car,
    title: "Personal Injury",
    description: "Comprehensive representation for accident victims seeking justice and fair compensation.",
  },
  {
    icon: Users,
    title: "Family Law",
    description: "Compassionate guidance through divorce, custody, and family matters.",
  },
  {
    icon: Scale,
    title: "Criminal Defense",
    description: "Aggressive defense protecting your rights and freedom at every stage.",
  },
  {
    icon: Briefcase,
    title: "Business Law",
    description: "Strategic counsel for contracts, disputes, and business formation.",
  },
  {
    icon: Home,
    title: "Estate Planning",
    description: "Secure your legacy with comprehensive wills, trusts, and estate administration.",
  },
  {
    icon: Heart,
    title: "Medical Malpractice",
    description: "Holding healthcare providers accountable for negligent care.",
  },
];

export const PracticeAreas = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Areas of Practice</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive legal services tailored to your unique needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {practiceAreas.map((area, index) => (
            <Card 
              key={index}
              className="p-8 hover-lift cursor-pointer border-border/50 bg-card backdrop-blur-sm"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-6 inline-flex p-4 rounded-xl bg-accent/10">
                <area.icon className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">{area.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{area.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
