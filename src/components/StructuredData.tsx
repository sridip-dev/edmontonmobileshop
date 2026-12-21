import { BUSINESS_DATA } from '../data/business';
import { SITE_URL } from '../seo/seoConfig';

interface StructuredDataProps {
  pageType?: 'Home' | 'About' | 'Services' | 'Gallery' | 'Contact' | 'Standard';
}

export function StructuredData({ pageType = 'Standard' }: StructuredDataProps) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "MobilePhoneStore",
    "@id": `${SITE_URL}/#local-business`,
    "name": BUSINESS_DATA.name,
    "legalName": BUSINESS_DATA.legalName,
    "url": SITE_URL,
    "telephone": BUSINESS_DATA.phone,
    "logo": `${SITE_URL}${BUSINESS_DATA.logo}`,
    "image": `${SITE_URL}${BUSINESS_DATA.logo}`,
    "hasMap": BUSINESS_DATA.mapsUrl,
    "description": BUSINESS_DATA.tagline,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": BUSINESS_DATA.streetAddress,
      "addressLocality": BUSINESS_DATA.locality,
      "addressRegion": BUSINESS_DATA.city,
      "postalCode": BUSINESS_DATA.postalCode,
      "addressCountry": BUSINESS_DATA.country
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 51.6145,
      "longitude": -0.0621
    },
    "areaServed": [
      "Edmonton",
      "Fore Street",
      "Enfield",
      "Tottenham",
      "North London",
      "London"
    ],
    "makesOffer": BUSINESS_DATA.services.map(s => ({
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": s.title,
        "description": s.shortDesc
      }
    }))
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    "url": SITE_URL,
    "name": BUSINESS_DATA.name,
    "publisher": {
      "@id": `${SITE_URL}/#local-business`
    }
  };

  const pageSpecificSchema = () => {
    switch (pageType) {
      case 'Home':
        return {
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${SITE_URL}/#webpage`,
          "url": SITE_URL,
          "name": BUSINESS_DATA.name,
          "isPartOf": { "@id": `${SITE_URL}/#website` },
          "about": { "@id": `${SITE_URL}/#local-business` }
        };
      case 'About':
        return {
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "@id": `${SITE_URL}/about-us#webpage`,
          "url": `${SITE_URL}/about-us`,
          "name": `About ${BUSINESS_DATA.name}`,
          "mainEntity": { "@id": `${SITE_URL}/#local-business` }
        };
      case 'Services':
        return {
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${SITE_URL}/services#webpage`,
          "url": `${SITE_URL}/services`,
          "name": `Services - ${BUSINESS_DATA.name}`,
          "mainEntity": { "@id": `${SITE_URL}/#local-business` }
        };
      case 'Gallery':
        return {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${SITE_URL}/gallery#webpage`,
          "url": `${SITE_URL}/gallery`,
          "name": `Gallery - ${BUSINESS_DATA.name}`
        };
      case 'Contact':
        return {
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "@id": `${SITE_URL}/contact-us#webpage`,
          "url": `${SITE_URL}/contact-us`,
          "name": `Contact ${BUSINESS_DATA.name}`,
          "mainEntity": { "@id": `${SITE_URL}/#local-business` }
        };
      default:
        return null;
    }
  };

  const specificSchema = pageSpecificSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      {specificSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(specificSchema) }}
        />
      )}
    </>
  );
}
