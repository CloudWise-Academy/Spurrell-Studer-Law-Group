import { Info, Users, Award } from "lucide-react";
import { Link } from "react-router-dom";

const aboutLinks = [
  {
    icon: Info,
    title: "Our Story",
    link: "/about",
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
    <div className="w-56 bg-background/98 backdrop-blur-xl border shadow-lg rounded-lg p-3">
      <ul className="space-y-1">
        {aboutLinks.map((item) => (
          <li key={item.title}>
            <Link
              to={item.link}
              className="flex items-center gap-3 p-3 rounded-md hover:bg-accent/50 transition-all duration-200 group"
            >
              <item.icon className="h-5 w-5 text-accent group-hover:scale-110 transition-transform" />
              <span className="font-medium text-sm text-foreground group-hover:text-accent transition-colors">
                {item.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
