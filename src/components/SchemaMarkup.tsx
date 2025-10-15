import { Helmet } from "react-helmet-async";

interface OrganizationSchemaProps {
  type?: "organization" | "localBusiness" | "legalService" | "attorney";
  name?: string;
  description?: string;
  service?: string;
  areaServed?: string[];
}

export const OrganizationSchema = ({ 
  type = "organization",
  name = "Premier Legal Services",
  description = "Experienced attorneys serving Johnson City, Bristol, and Kingsport, TN. Personal injury, bankruptcy, disability, and more.",
  service,
  areaServed = ["Johnson City, TN", "Bristol, TN", "Kingsport, TN"]
}: OrganizationSchemaProps) => {
  const baseSchema = {
    "@context": "https://schema.org",
    "@type": type === "organization" ? "LegalService" : type === "localBusiness" ? "Attorney" : "LegalService",
    "name": name,
    "description": description,
    "url": "https://yourfirm.com",
    "telephone": "+1-423-XXX-XXXX",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "123 Main Street",
      "addressLocality": "Johnson City",
      "addressRegion": "TN",
      "postalCode": "37601",
      "addressCountry": "US"
    },
    "areaServed": areaServed.map(area => ({
      "@type": "City",
      "name": area
    })),
    "openingHours": "Mo,Tu,We,Th,Fr 09:00-17:00",
    "image": "https://yourfirm.com/logo.png"
  };

  if (service) {
    baseSchema["serviceType"] = service;
  }

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(baseSchema)}
      </script>
    </Helmet>
  );
};

interface FAQSchemaProps {
  faqs: Array<{ question: string; answer: string }>;
}

export const FAQSchema = ({ faqs }: FAQSchemaProps) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};

interface BreadcrumbSchemaProps {
  items: Array<{ name: string; url: string }>;
}

export const BreadcrumbSchema = ({ items }: BreadcrumbSchemaProps) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};

interface ServiceSchemaProps {
  name: string;
  description: string;
  serviceType: string;
  provider?: string;
}

export const ServiceSchema = ({ 
  name, 
  description, 
  serviceType,
  provider = "Premier Legal Services" 
}: ServiceSchemaProps) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": serviceType,
    "name": name,
    "description": description,
    "provider": {
      "@type": "LegalService",
      "name": provider,
      "areaServed": [
        {
          "@type": "City",
          "name": "Johnson City, TN"
        },
        {
          "@type": "City",
          "name": "Bristol, TN"
        },
        {
          "@type": "City",
          "name": "Kingsport, TN"
        }
      ]
    },
    "audience": {
      "@type": "Audience",
      "audienceType": "Individuals seeking legal assistance"
    }
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};
