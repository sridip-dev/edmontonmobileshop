import { SEO } from '../components/SEO';
import { StructuredData } from '../components/StructuredData';
import { SEO_CONFIG } from '../seo/seoConfig';
import { BUSINESS_DATA } from '../data/business';
import { BusinessCardSection } from '../components/BusinessCardSection';
import { LocationSection } from '../components/LocationSection';
import { CTA } from '../components/CTA';
import { Phone, MapPin, ArrowUpRight, ShieldCheck, Store, Wrench } from 'lucide-react';

export function AboutPage() {
  return (
    <>
      <SEO seo={SEO_CONFIG.about} />
      <StructuredData pageType="About" />

      {/* Hero Header */}
      <section className="pt-32 md:pt-40 pb-16 px-4 sm:px-6 relative">
        <div className="max-w-7xl mx-auto space-y-6">
          <h1 className="text-4xl sm:text-6xl font-black text-[#064789] tracking-tight leading-[1.02] max-w-4xl">
            YOUR LOCAL MOBILE SHOP <br />
            ON FORE STREET
          </h1>

          <p className="text-base sm:text-lg text-[#064789]/80 max-w-2xl leading-relaxed">
            Located at 166 Fore Street, Edmonton, London N18 2JB. We are your friendly neighborhood mobile phone repair and accessory retail destination.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href={`tel:${BUSINESS_DATA.phone}`}
              className="px-6 py-3.5 rounded-2xl text-xs font-extrabold neu-btn-primary flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#A5BE00]" />
              <span>CALL THE SHOP</span>
            </a>

            <a
              href={BUSINESS_DATA.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-2xl text-xs font-extrabold neu-btn-secondary flex items-center gap-2"
            >
              <MapPin className="w-4 h-4 text-[#679436]" />
              <span>GET DIRECTIONS</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Layered Visual Story Section */}
      <section className="py-16 px-4 sm:px-6 relative bg-[#EBF2FA]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Collage Composition */}
            <div className="lg:col-span-6 relative grid grid-cols-2 gap-4">
              <div className="neu-raised rounded-3xl p-3 border border-white/60">
                <img
                  src="/gallery/shop_outside.webp"
                  alt="Edmonton Mobile Shop Storefront on Fore Street"
                  className="w-full h-56 object-cover rounded-2xl"
                />
              </div>

              <div className="neu-raised rounded-3xl p-3 border border-white/60 mt-8">
                <img
                  src="/gallery/shop_inside2.webp"
                  alt="Edmonton Mobile Shop Interior Display"
                  className="w-full h-56 object-cover rounded-2xl"
                />
              </div>
            </div>

            {/* Right Narrative */}
            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-3xl sm:text-4xl font-black text-[#064789] tracking-tight">
                COMMUNITY DRIVEN MOBILE REPAIR & ACCESSORY CARE
              </h2>

              <p className="text-sm text-[#064789]/80 leading-relaxed">
                At Edmonton Mobile Shop, we take pride in offering friendly, practical, and transparent services for smartphone users in North London. Whether you need a screen guard replaced, high-speed wall chargers, protective phone cases, or device hardware repairs, we are here to assist.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3 text-xs font-bold text-[#064789]">
                  <ShieldCheck className="w-4 h-4 text-[#A5BE00] shrink-0 mt-0.5" />
                  <span>On-site screen protector fitting & glass replacements</span>
                </div>
                <div className="flex items-start gap-3 text-xs font-bold text-[#064789]">
                  <Wrench className="w-4 h-4 text-[#679436] shrink-0 mt-0.5" />
                  <span>Quality repair parts for Apple iPhone, Samsung Galaxy, Pixel, and more</span>
                </div>
                <div className="flex items-start gap-3 text-xs font-bold text-[#064789]">
                  <Store className="w-4 h-4 text-[#427AA1] shrink-0 mt-0.5" />
                  <span>Convenient high street location at 166 Fore Street, Edmonton</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Official Business Card Collateral */}
      <BusinessCardSection />

      {/* Store Location */}
      <LocationSection />

      {/* Final CTA */}
      <CTA />
    </>
  );
}
