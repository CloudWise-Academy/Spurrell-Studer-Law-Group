import { Info, Users, Award, Route } from "lucide-react";
import { Link } from "react-router-dom";

const aboutLinks = [
  {
    icon: Info,
    title: "Our Story",
    link: "/about",
  },
  {
    icon: Route,
    title: "Our Process",
    link: "/our-process",
  },
  {
    icon: Users,
    title: "Meet Our Team",
    link: "/attorneys",
  },
  {
    icon: Award,
    title: "Why Choose Us",
    link: "/about#why-choose-us",
  },
];

export const DropdownAbout = () => {
  return (
    <div className="w-48 p-3">
      <ul className="space-y-1">
        {aboutLinks.map((item) => (
          <li key={item.title}>
            <Link
              to={item.link}
              className="flex items-center gap-2 p-2 rounded-md hover:bg-accent/10 transition-colors"
            >
              <item.icon className="h-4 w-4 text-accent" />
              <span className="font-medium text-sm text-foreground">
                {item.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
