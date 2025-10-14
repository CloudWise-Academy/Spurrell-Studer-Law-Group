import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";
import { FileText } from "lucide-react";

const sitemapData = [
  {
    category: "Main Pages",
    links: [
      { title: "Home", url: "/" },
      { title: "About Us", url: "/about" },
      { title: "Our Attorneys", url: "/attorneys" },
      { title: "Contact", url: "/contact" },
      { title: "FAQ", url: "/faq" },
      { title: "Locations We Serve", url: "/locations" },
    ]
  },
  {
    category: "Practice Areas",
    links: [
      { title: "Bankruptcy Law", url: "/bankruptcy" },
      { title: "Chapter 7 Bankruptcy", url: "/bankruptcy/chapter-7" },
      { title: "Chapter 13 Bankruptcy", url: "/bankruptcy/chapter-13" },
      { title: "Bankruptcy FAQ", url: "/bankruptcy/faq" },
      { title: "Social Security Disability (SSDI)", url: "/disability" },
      { title: "SSDI Application Process", url: "/disability/application" },
      { title: "SSDI Denials & Appeals", url: "/disability/appeals" },
      { title: "Disability FAQ", url: "/disability/faq" },
      { title: "Personal Injury", url: "/personal-injury" },
      { title: "Auto Accidents", url: "/personal-injury/auto-accidents" },
      { title: "Slip & Fall", url: "/personal-injury/slip-and-fall" },
      { title: "Workplace Injuries", url: "/personal-injury/workplace-injuries" },
      { title: "Wrongful Death", url: "/personal-injury/wrongful-death" },
      { title: "Family Law", url: "/family-law" },
      { title: "Criminal Defense", url: "/criminal-defense" },
      { title: "Business Law", url: "/business-law" },
      { title: "Estate Planning", url: "/estate-planning" },
      { title: "Medical Malpractice", url: "/medical-malpractice" },
    ]
  },
  {
    category: "Johnson City, TN",
    links: [
      { title: "Johnson City Bankruptcy Lawyer", url: "/locations/johnson-city/bankruptcy" },
      { title: "Johnson City Disability Lawyer", url: "/locations/johnson-city/disability" },
      { title: "Johnson City Personal Injury Lawyer", url: "/locations/johnson-city/personal-injury" },
    ]
  },
  {
    category: "Bristol, TN",
    links: [
      { title: "Bristol Bankruptcy Attorney", url: "/locations/bristol/bankruptcy" },
      { title: "Bristol Disability Lawyer", url: "/locations/bristol/disability" },
      { title: "Bristol Personal Injury Lawyer", url: "/locations/bristol/personal-injury" },
    ]
  },
  {
    category: "Kingsport, TN",
    links: [
      { title: "Kingsport Bankruptcy Lawyer", url: "/locations/kingsport/bankruptcy" },
      { title: "Kingsport Disability Attorney", url: "/locations/kingsport/disability" },
      { title: "Kingsport Personal Injury Lawyer", url: "/locations/kingsport/personal-injury" },
    ]
  },
  {
    category: "Resources",
    links: [
      { title: "Legal Blog", url: "/blog" },
      { title: "Success Stories & Case Results", url: "/success-stories" },
    ]
  },
  {
    category: "Interactive Tools",
    links: [
      { title: "Bankruptcy Eligibility Calculator", url: "/bankruptcy-calculator" },
      { title: "SSDI Approval Assessment", url: "/disability-assessment" },
      { title: "Personal Injury Settlement Estimator", url: "/injury-estimator" },
    ]
  },
  {
    category: "Legal",
    links: [
      { title: "Privacy Policy", url: "/privacy-policy" },
      { title: "Terms of Service", url: "/terms-of-service" },
    ]
  },
];

const Sitemap = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <div className="inline-flex p-4 rounded-full bg-accent/10 mb-6">
                <FileText className="h-12 w-12 text-accent" />
              </div>
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Sitemap
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Complete directory of all pages on our website
              </p>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12">
                {sitemapData.map((section, idx) => (
                  <div key={idx}>
                    <h2 className="text-2xl font-display font-bold mb-6 text-accent">
                      {section.category}
                    </h2>
                    <ul className="space-y-3">
                      {section.links.map((link, linkIdx) => (
                        <li key={linkIdx}>
                          <Link 
                            to={link.url}
                            className="text-muted-foreground hover:text-accent transition-colors flex items-center gap-2"
                          >
                            <span className="w-2 h-2 rounded-full bg-accent/50" />
                            {link.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Sitemap;
