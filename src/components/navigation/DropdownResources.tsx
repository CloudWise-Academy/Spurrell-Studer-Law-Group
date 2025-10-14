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
    <div className="w-56 p-3">
      <ul className="space-y-1">
        {resources.map((resource) => (
          <li key={resource.title}>
            <Link
              to={resource.link}
              className="flex items-start gap-2 p-2 rounded-md hover:bg-accent/10 transition-colors"
            >
              <resource.icon className="h-4 w-4 text-accent mt-0.5" />
              <div>
                <h4 className="font-medium text-sm text-foreground">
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
