import { Scale, Briefcase, Users, Home, Heart, Gavel } from "lucide-react";
import { Link } from "react-router-dom";

const practiceAreas = [
  {
    icon: Scale,
    title: "Bankruptcy",
    description: "Chapter 7 & 13 debt relief solutions",
    link: "/bankruptcy",
  },
  {
    icon: Briefcase,
    title: "Personal Injury",
    description: "Get compensation for your injuries",
    link: "/personal-injury",
  },
  {
    icon: Users,
    title: "Disability",
    description: "SSDI & SSI claims assistance",
    link: "/disability",
  },
  {
    icon: Home,
    title: "Family Law",
    description: "Divorce, custody & support matters",
    link: "/family-law",
  },
  {
    icon: Heart,
    title: "Estate Planning",
    description: "Wills, trusts & probate services",
    link: "/estate-planning",
  },
  {
    icon: Gavel,
    title: "Criminal Defense",
    description: "Experienced legal representation",
    link: "/criminal-defense",
  },
];

export const MegaMenuPracticeAreas = () => {
  return (
    <div className="w-full bg-background/98 backdrop-blur-xl border-t shadow-lg p-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          {practiceAreas.map((area, index) => (
            <Link
              key={area.title}
              to={area.link}
              className="group flex items-start gap-3 p-4 rounded-lg hover:bg-accent/50 transition-all duration-200 hover:shadow-md"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <area.icon className="h-6 w-6 text-accent mt-1 group-hover:scale-110 transition-transform" />
              <div>
                <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors">
                  {area.title}
                </h3>
                <p className="text-sm text-muted-foreground">{area.description}</p>
              </div>
            </Link>
          ))}
        </div>
        <Link
          to="/practice-areas"
          className="text-sm text-accent hover:underline font-medium inline-flex items-center gap-1"
        >
          View All Services →
        </Link>
      </div>
    </div>
  );
};
