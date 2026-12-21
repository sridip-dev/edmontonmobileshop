export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  features: string[];
}

export interface BrandItem {
  name: string;
  logo: string;
  tagline: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  businessName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: 'Showcase' | 'Interior' | 'Exterior';
  aspectRatio: 'tall' | 'wide' | 'square';
}

export const BUSINESS_DATA = {
  name: "Edmonton Mobile Shop",
  legalName: "Edmonton Mobile Shop Ltd",
  category: "Mobile Phone Repairs & Accessories",
  address: "166 Fore Street, Edmonton, London N18 2JB, United Kingdom",
  streetAddress: "166 Fore Street",
  locality: "Edmonton",
  city: "London",
  postalCode: "N18 2JB",
  country: "GB",
  phone: "+44 20 8807 9972",
  phoneDisplay: "020 8807 9972",
  whatsappPhone: "+44 7448 688310",
  whatsappClean: "447448688310",
  mapsUrl: "https://maps.app.goo.gl/7KdvS7xajfVLLZ7P6",
  logo: "/edmonton-mobile-shop-logo-192x192.webp",
  logoFull: "/assets/logo.webp",
  businessCard: "/assets/business-card.webp",
  tagline: "Mobile phone repairs, screen protection, chargers and accessories on Fore Street, Edmonton, London.",
  heroHeading: "MOBILE PHONE REPAIRS & ACCESSORIES EDMONTON",
  
  services: [
    {
      id: "repairs",
      number: "01",
      title: "Mobile Phone Repairs",
      shortDesc: "Fast and reliable hardware and component repairs for popular smartphone models.",
      fullDesc: "Comprehensive repair solutions on Fore Street for damaged screens, degraded batteries, faulty charging ports, broken cameras, water exposure, and audio components. Every repair is performed using quality components and precision tools.",
      iconName: "Wrench",
      features: [
        "Cracked screen and OLED replacement",
        "Battery diagnostics & replacements",
        "Charging port & microphone repair",
        "Camera lens & module fixes"
      ]
    },
    {
      id: "screen-guard",
      number: "02",
      title: "Screen Guard Replacement",
      shortDesc: "Precision-fitted protective glass and anti-shatter screen guards installed in-store.",
      fullDesc: "Upgrade your phone's front glass security with expert bubble-free installation of ultra-clear tempered glass and privacy screen protectors, custom-fitted for all major brands.",
      iconName: "Shield",
      features: [
        "9H hardness tempered glass",
        "Privacy filter glass options",
        "Professional bubble-free fitting",
        "Scratch and impact resistance"
      ]
    },
    {
      id: "screen-protection",
      number: "03",
      title: "Screen Protection",
      shortDesc: "Advanced nano-coatings and edge-to-edge protective films for daily durability.",
      fullDesc: "Protect your smartphone display from daily wear and drop impacts. We provide multi-layer shock absorbent films and edge-to-edge curved screen protection.",
      iconName: "Smartphone",
      features: [
        "Curved screen full coverage",
        "Oleophobic anti-fingerprint coating",
        "HD clarity transparency",
        "Drop shock absorption"
      ]
    },
    {
      id: "accessories",
      number: "04",
      title: "Smartphone Accessories",
      shortDesc: "High-grade everyday phone essentials, adapters, mounts, and audio gear.",
      fullDesc: "Browse a selected stock of mobile phone accessories including MagSafe mounts, ring holders, Bluetooth audio devices, earphone adapters, and memory storage solutions.",
      iconName: "ShoppingBag",
      features: [
        "MagSafe & magnetic accessories",
        "Car phone mounts & holders",
        "Audio adapters & headphones",
        "Memory cards & storage expanders"
      ]
    },
    {
      id: "chargers",
      number: "05",
      title: "Chargers & Charging Cables",
      shortDesc: "High-speed wall plugs, braided charging leads, and multi-device accessories.",
      fullDesc: "Never run out of power with our fast-charging wall adapters, heavy-duty USB-C and Lightning cables, multi-port power hubs, and wireless charging pads.",
      iconName: "Cable",
      features: [
        "Power Delivery (PD) fast wall plugs",
        "Reinforced braided USB-C & Lightning cables",
        "Wireless Qi charging pads",
        "12V fast car chargers"
      ]
    },
    {
      id: "cases",
      number: "06",
      title: "Protective Phone Cases",
      shortDesc: "Durable armor, sleek silicone, and wallet cases for iPhone, Samsung, Pixel & more.",
      fullDesc: "Combine style and drop protection. We stock clear anti-yellowing covers, rugged dual-layer shockproof cases, genuine leather flip wallets, and slim silicone grips.",
      iconName: "ShieldCheck",
      features: [
        "Drop-tested shockproof armor",
        "Ultra-clear anti-yellowing TPU",
        "Executive wallet & folio cases",
        "Slim ergonomic silicone covers"
      ]
    },
    {
      id: "support",
      number: "07",
      title: "General Mobile Phone Support",
      shortDesc: "Practical setup help, SIM configuration, software guidance, and advice.",
      fullDesc: "Need help setting up a new phone or resolving a software glitch? Our friendly team on Fore Street assists with SIM tray extraction, data migration guidance, and general troubleshooting.",
      iconName: "Phone",
      features: [
        "Data migration & setup advice",
        "SIM card fitting & unlocking guidance",
        "Basic software troubleshooting",
        "Device accessory matching"
      ]
    }
  ] as ServiceItem[],

  brands: [
    { name: "Apple", logo: "/Mobile Brands Logos/APPLE.webp", tagline: "iPhone & iPad" },
    { name: "Samsung", logo: "/Mobile Brands Logos/SAMSUNG.webp", tagline: "Galaxy Series" },
    { name: "Google Pixel", logo: "/Mobile Brands Logos/GOOGLE.webp", tagline: "Pixel Series" },
    { name: "Xiaomi", logo: "/Mobile Brands Logos/XIAOMI.webp", tagline: "Redmi & Poco" },
    { name: "Motorola", logo: "/Mobile Brands Logos/MOTO.webp", tagline: "Moto Series" },
    { name: "Sony", logo: "/Mobile Brands Logos/SONY.webp", tagline: "Xperia Series" },
    { name: "OPPO", logo: "/Mobile Brands Logos/OPPO.webp", tagline: "Reno & Find" },
    { name: "Nothing", logo: "/Mobile Brands Logos/NOTHING.webp", tagline: "Phone (1) & (2)" },
    { name: "HMD", logo: "/Mobile Brands Logos/HMD.webp", tagline: "Nokia & HMD" },
    { name: "Huawei", logo: "/Mobile Brands Logos/HUAWEI.webp", tagline: "P & Mate Series" }
  ] as BrandItem[],

  testimonials: [
    {
      id: "rev-1",
      name: "Zeynel Shakir",
      businessName: "Edmonton Mobile Shop",
      rating: 5,
      comment: "Super quick mobile phone repair and top-quality screen protector fitting. Fantastic local service on Fore Street!",
      date: "Sept-2026"
    },
    {
      id: "rev-2",
      name: "Shakir Ullah Khan",
      businessName: "Edmonton Mobile Shop",
      rating: 5,
      comment: "Great collection of fast chargers, cables, and protective cases. Highly recommended for phone accessories!",
      date: "Feb-2026"
    },
    {
      id: "rev-3",
      name: "Saidullah Khan",
      businessName: "Edmonton Mobile Shop",
      rating: 5,
      comment: "Excellent customer service and reliable smartphone diagnostics. Very friendly and helpful staff!",
      date: "Oct-2025"
    }
  ] as TestimonialItem[],

  gallery: [
    { id: "g1", src: "/gallery/shop_outside.webp", title: "Storefront at 166 Fore Street", category: "Exterior", aspectRatio: "wide" },
    { id: "g2", src: "/gallery/shop_inside1.webp", title: "Edmonton Mobile Shop Interior", category: "Interior", aspectRatio: "tall" },
    { id: "g3", src: "/gallery/shop_showcase1.webp", title: "Phone Cases & Accessories Showcase", category: "Showcase", aspectRatio: "square" },
    { id: "g4", src: "/gallery/shop_inside2.webp", title: "Screen Protector & Cables Display", category: "Interior", aspectRatio: "tall" },
    { id: "g5", src: "/gallery/shop_showcase2.webp", title: "Fast Chargers & Wall Plugs Wall", category: "Showcase", aspectRatio: "square" },
    { id: "g6", src: "/gallery/shop_inside3.webp", title: "Retail Counter & Service Station", category: "Interior", aspectRatio: "wide" },
    { id: "g7", src: "/gallery/shop_showcase3.webp", title: "Smartphone Protection Collection", category: "Showcase", aspectRatio: "tall" },
    { id: "g8", src: "/gallery/shop_inside4.webp", title: "Store Organization & Stock Display", category: "Interior", aspectRatio: "square" },
    { id: "g9", src: "/gallery/shop_showcase4.webp", title: "Braided Cables & Audio Adapters", category: "Showcase", aspectRatio: "wide" },
    { id: "g10", src: "/gallery/shop_inside5.webp", title: "Customer Service & Advice Counter", category: "Interior", aspectRatio: "tall" },
    { id: "g11", src: "/gallery/shop_showcase5.webp", title: "Heavy Duty Shockproof Covers", category: "Showcase", aspectRatio: "square" },
    { id: "g12", src: "/gallery/shop_showcase6.webp", title: "MagSafe Compatible Gear", category: "Showcase", aspectRatio: "wide" },
    { id: "g13", src: "/gallery/shop_showcase7.webp", title: "Screen Guard Fitting Area", category: "Showcase", aspectRatio: "square" },
    { id: "g14", src: "/gallery/shop_showcase8.webp", title: "Complete Mobile Retail Experience", category: "Showcase", aspectRatio: "tall" }
  ] as GalleryItem[]
};
