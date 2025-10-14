import { MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const locations = [
  {
    city: "Johnson City",
    areas: [
      { name: "Bankruptcy", link: "/locations/johnson-city/bankruptcy" },
      { name: "Personal Injury", link: "/locations/johnson-city/personal-injury" },
      { name: "Disability", link: "/locations/johnson-city/disability" },
    ],
  },
  {
    city: "Bristol",
    areas: [
      { name: "Bankruptcy", link: "/locations/bristol/bankruptcy" },
      { name: "Personal Injury", link: "/locations/bristol/personal-injury" },
      { name: "Disability", link: "/locations/bristol/disability" },
    ],
  },
  {
    city: "Kingsport",
    areas: [
      { name: "Bankruptcy", link: "/locations/kingsport/bankruptcy" },
      { name: "Personal Injury", link: "/locations/kingsport/personal-injury" },
      { name: "Disability", link: "/locations/kingsport/disability" },
    ],
  },
];

export const MegaMenuLocations = () => {
  return (
    <div className="w-[500px] p-4">
      <div className="grid grid-cols-3 gap-4">
        {locations.map((location) => (
          <div key={location.city} className="space-y-2">
            <div className="flex items-center gap-2 pb-2 border-b">
              <MapPin className="h-4 w-4 text-accent" />
              <h3 className="font-semibold text-sm text-foreground">{location.city}</h3>
            </div>
            <ul className="space-y-1">
              {location.areas.map((area) => (
                <li key={area.name}>
                  <Link
                    to={area.link}
                    className="text-xs text-muted-foreground hover:text-accent transition-colors block py-1"
                  >
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};
