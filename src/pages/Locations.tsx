import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { MapPin, Phone, Clock } from "lucide-react";
import { Link } from "react-router-dom";

const locations = [
  {
    city: "Johnson City",
    county: "Washington County",
    description: "Serving Johnson City and the surrounding areas with comprehensive legal services",
    areas: [
      { name: "Bankruptcy", link: "/locations/johnson-city/bankruptcy" },
      { name: "SSDI / Disability", link: "/locations/johnson-city/disability" },
      { name: "Personal Injury", link: "/locations/johnson-city/personal-injury" },
    ]
  },
  {
    city: "Bristol",
    county: "Sullivan County",
    description: "Dedicated legal representation for Bristol residents and families",
    areas: [
      { name: "Bankruptcy", link: "/locations/bristol/bankruptcy" },
      { name: "SSDI / Disability", link: "/locations/bristol/disability" },
      { name: "Personal Injury", link: "/locations/bristol/personal-injury" },
    ]
  },
  {
    city: "Kingsport",
    county: "Sullivan County",
    description: "Experienced attorneys serving the Kingsport community",
    areas: [
      { name: "Bankruptcy", link: "/locations/kingsport/bankruptcy" },
      { name: "SSDI / Disability", link: "/locations/kingsport/disability" },
      { name: "Personal Injury", link: "/locations/kingsport/personal-injury" },
    ]
  },
];

const Locations = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Serving the Tri-Cities
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Local legal expertise throughout Northeast Tennessee
              </p>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-3 gap-8 mb-16">
                <Card className="p-6 text-center">
                  <MapPin className="h-12 w-12 text-accent mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold mb-2">Local Presence</h3>
                  <p className="text-muted-foreground">
                    Deep roots in the Tri-Cities with knowledge of local courts and procedures
                  </p>
                </Card>
                <Card className="p-6 text-center">
                  <Phone className="h-12 w-12 text-accent mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold mb-2">Accessible</h3>
                  <p className="text-muted-foreground">
                    Easy to reach by phone, email, or in-person consultation
                  </p>
                </Card>
                <Card className="p-6 text-center">
                  <Clock className="h-12 w-12 text-accent mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold mb-2">15+ Years</h3>
                  <p className="text-muted-foreground">
                    Over a decade serving families and businesses in the region
                  </p>
                </Card>
              </div>

              <h2 className="text-4xl font-display font-bold mb-12 text-center">
                Communities We Serve
              </h2>

              <div className="space-y-8">
                {locations.map((location, idx) => (
                  <Card key={idx} className="p-8">
                    <div className="mb-6">
                      <h3 className="text-3xl font-display font-bold mb-2">
                        {location.city}, TN
                      </h3>
                      <p className="text-muted-foreground mb-1">{location.county}</p>
                      <p className="text-muted-foreground">{location.description}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3">Practice Areas in {location.city}:</h4>
                      <div className="grid sm:grid-cols-3 gap-4">
                        {location.areas.map((area, areaIdx) => (
                          <Link key={areaIdx} to={area.link}>
                            <div className="p-4 border rounded-lg hover:bg-accent/5 transition-colors cursor-pointer">
                              <p className="font-medium text-accent">{area.name}</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              <div className="mt-16 text-center">
                <h3 className="text-2xl font-display font-bold mb-4">
                  Other Areas We Serve
                </h3>
                <div className="flex flex-wrap justify-center gap-4 text-muted-foreground">
                  <span>Bluff City</span>
                  <span>•</span>
                  <span>Elizabethton</span>
                  <span>•</span>
                  <span>Piney Flats</span>
                  <span>•</span>
                  <span>Gray</span>
                  <span>•</span>
                  <span>Jonesborough</span>
                  <span>•</span>
                  <span>Mount Carmel</span>
                  <span>•</span>
                  <span>Sullivan County</span>
                  <span>•</span>
                  <span>Washington County</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto">
              <Card className="p-8 bg-card">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-display font-bold mb-4">Our Office</h2>
                  <div className="space-y-2 text-muted-foreground">
                    <p className="flex items-center justify-center gap-2">
                      <MapPin className="h-5 w-5 text-accent" />
                      123 Main Street, Johnson City, TN 37601
                    </p>
                    <p className="flex items-center justify-center gap-2">
                      <Phone className="h-5 w-5 text-accent" />
                      (423) 555-0123
                    </p>
                    <p className="flex items-center justify-center gap-2">
                      <Clock className="h-5 w-5 text-accent" />
                      Monday - Friday: 9:00 AM - 5:00 PM
                    </p>
                  </div>
                </div>
                <div className="text-center">
                  <Link to="/contact">
                    <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg hover:shadow-xl font-semibold h-12 rounded-lg px-8">
                      Schedule Your Free Consultation
                    </button>
                  </Link>
                </div>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Locations;
