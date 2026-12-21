export interface PageSEO {
  title: string;
  description: string;
  canonical: string;
  keywords: string;
}

export const SITE_URL = "https://edmontonmobileshop.co.uk";

export const SEO_CONFIG: Record<string, PageSEO> = {
  home: {
    title: "Mobile Phone Repairs & Accessories in Edmonton Shop",
    description: "Edmonton Mobile Shop on Fore Street provides fast smartphone repairs, screen protector fitting, chargers, and quality phone accessories in Edmonton, London.",
    canonical: `${SITE_URL}/`,
    keywords: "mobile phone shop Edmonton, mobile phone repair Edmonton, phone repair Edmonton London, phone shop Edmonton London, mobile phone accessories Edmonton, phone accessories Edmonton, screen guard replacement Edmonton, screen protector Edmonton, phone charger Edmonton, mobile repair Fore Street"
  },
  about: {
    title: "About Edmonton Mobile Shop | Phone Repairs Edmonton",
    description: "Discover Edmonton Mobile Shop on Fore Street, London. Learn about our trusted smartphone repair services, screen protection, and mobile accessory selection.",
    canonical: `${SITE_URL}/about-us`,
    keywords: "about Edmonton Mobile Shop, local phone shop Edmonton, Fore Street mobile repair shop, smartphone repairs Edmonton N18"
  },
  services: {
    title: "Mobile Phone Repair & Accessory Services in Edmonton",
    description: "Explore expert mobile phone repairs, screen guard fitting, battery replacements, fast wall chargers, and protective cases at Edmonton Mobile Shop in London.",
    canonical: `${SITE_URL}/services`,
    keywords: "mobile repair services Edmonton, screen replacement Edmonton, phone chargers Edmonton, protective phone cases Fore Street"
  },
  gallery: {
    title: "Edmonton Mobile Shop Gallery | Shop Photos & Repairs",
    description: "View the store gallery of Edmonton Mobile Shop on Fore Street. Browse photos of our retail interior, screen fitting station, and phone accessories collection.",
    canonical: `${SITE_URL}/gallery`,
    keywords: "Edmonton Mobile Shop photos, Fore Street phone shop gallery, mobile accessories showcase Edmonton"
  },
  contact: {
    title: "Contact Edmonton Mobile Shop | 166 Fore Street London",
    description: "Contact Edmonton Mobile Shop at 166 Fore Street, Edmonton, London N18 2JB. Call 020 8807 9972 for phone repair quotes, store directions, and stock info.",
    canonical: `${SITE_URL}/contact-us`,
    keywords: "contact Edmonton Mobile Shop, 166 Fore Street phone number, Edmonton phone repair directions, N18 2JB mobile shop"
  },
  terms: {
    title: "Terms & Conditions | Edmonton Mobile Shop London N18",
    description: "Read the official terms and conditions for Edmonton Mobile Shop. Learn about our retail policies, phone repair guidelines, and website usage terms in London.",
    canonical: `${SITE_URL}/terms-conditions`,
    keywords: "terms and conditions Edmonton Mobile Shop, shop usage terms"
  },
  privacy: {
    title: "Privacy Policy | Edmonton Mobile Shop, London N18",
    description: "Review the privacy policy of Edmonton Mobile Shop on Fore Street, London. Understand how we protect customer data, contact queries, and personal information.",
    canonical: `${SITE_URL}/privacy-policy`,
    keywords: "privacy policy Edmonton Mobile Shop, data protection"
  },
  notFound: {
    title: "Page Not Found 404 | Edmonton Mobile Shop, London",
    description: "The requested page could not be found on Edmonton Mobile Shop. Return to our homepage to explore mobile phone repairs, screen protection, and accessories.",
    canonical: `${SITE_URL}/404`,
    keywords: "404 page not found Edmonton Mobile Shop"
  }
};
