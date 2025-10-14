import { BookOpen, Trophy, HelpCircle, Calculator } from "lucide-react";
import { Link } from "react-router-dom";

const resources = [
  {
    icon: BookOpen,
    title: "Blog",
    description: "Legal insights & updates",
    link: "/blog",
  },
  {
    icon: Trophy,
    title: "Success Stories",
    description: "Real client outcomes",
    link: "/success-stories",
  },
  {
    icon: HelpCircle,
    title: "FAQ",
    description: "Common questions answered",
    link: "/faq",
  },
  {
    icon: Calculator,
    title: "Calculators",
    description: "Estimate your case value",
    link: "/bankruptcy-calculator",
  },
];

export const DropdownResources = () => {
  return (
    <div className="w-64 bg-background/98 backdrop-blur-xl border shadow-lg rounded-lg p-3">
      <ul className="space-y-1">
        {resources.map((resource) => (
          <li key={resource.title}>
            <Link
              to={resource.link}
              className="flex items-start gap-3 p-3 rounded-md hover:bg-accent/50 transition-all duration-200 group"
            >
              <resource.icon className="h-5 w-5 text-accent mt-0.5 group-hover:scale-110 transition-transform" />
              <div>
                <h4 className="font-medium text-sm text-foreground group-hover:text-accent transition-colors">
                  {resource.title}
                </h4>
                <p className="text-xs text-muted-foreground">{resource.description}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
