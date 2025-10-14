import { MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const locations = [
  {
    city: "Johnson City",
    areas: [
      { name: "Bankruptcy", link: "/locations/johnson-city-bankruptcy" },
      { name: "Personal Injury", link: "/locations/johnson-city-personal-injury" },
      { name: "Disability", link: "/locations/johnson-city-disability" },
    ],
  },
  {
    city: "Bristol",
    areas: [
      { name: "Bankruptcy", link: "/locations/bristol-bankruptcy" },
      { name: "Personal Injury", link: "/locations/bristol-personal-injury" },
      { name: "Disability", link: "/locations/bristol-disability" },
    ],
  },
  {
    city: "Kingsport",
    areas: [
      { name: "Bankruptcy", link: "/locations/kingsport-bankruptcy" },
      { name: "Personal Injury", link: "/locations/kingsport-personal-injury" },
      { name: "Disability", link: "/locations/kingsport-disability" },
    ],
  },
];

export const MegaMenuLocations = () => {
  return (
    <div className="w-full bg-background/98 backdrop-blur-xl border-t shadow-lg p-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
          {locations.map((location, index) => (
            <div
              key={location.city}
              className="space-y-3"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-center gap-2 pb-2 border-b">
                <MapPin className="h-5 w-5 text-accent" />
                <h3 className="font-semibold text-foreground">{location.city}</h3>
              </div>
              <ul className="space-y-2">
                {location.areas.map((area) => (
                  <li key={area.name}>
                    <Link
                      to={area.link}
                      className="text-sm text-muted-foreground hover:text-accent transition-colors hover:underline block py-1"
                    >
                      {area.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link
          to="/locations"
          className="text-sm text-accent hover:underline font-medium inline-flex items-center gap-1"
        >
          View All Locations →
        </Link>
      </div>
    </div>
  );
};
