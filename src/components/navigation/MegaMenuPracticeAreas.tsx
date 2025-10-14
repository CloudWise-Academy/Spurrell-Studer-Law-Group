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
    <div className="w-[600px] p-4">
      <div className="grid grid-cols-2 gap-3">
        {practiceAreas.map((area) => (
          <Link
            key={area.title}
            to={area.link}
            className="flex items-start gap-3 p-3 rounded-md hover:bg-accent/10 transition-colors"
          >
            <area.icon className="h-5 w-5 text-accent mt-0.5" />
            <div>
              <h3 className="font-semibold text-sm text-foreground">
                {area.title}
              </h3>
              <p className="text-xs text-muted-foreground">{area.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
