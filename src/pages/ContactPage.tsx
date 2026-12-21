import { SEO } from '../components/SEO';
import { StructuredData } from '../components/StructuredData';
import { SEO_CONFIG } from '../seo/seoConfig';
import { BUSINESS_DATA } from '../data/business';
import { LocationSection } from '../components/LocationSection';
import { CTA } from '../components/CTA';
import { Phone, MapPin, ArrowUpRight, Navigation } from 'lucide-react';

export function ContactPage() {
  return (
    <>
      <SEO seo={SEO_CONFIG.contact} />
      <StructuredData pageType="Contact" />

      {/* Hero Header */}
      <section className="pt-32 md:pt-40 pb-12 px-4 sm:px-6 relative">
        <div className="max-w-7xl mx-auto space-y-6">
          <h1 className="text-4xl sm:text-6xl font-black text-[#064789] tracking-tight leading-[1.02]">
            GET IN TOUCH WITH US
          </h1>

          <p className="text-base sm:text-lg text-[#064789]/80 max-w-2xl leading-relaxed">
            Have a question about phone repairs, screen protector availability, or mobile accessories? Give us a call or visit our store on Fore Street, Edmonton.
          </p>
        </div>
      </section>

      {/* Contact Cards Grid */}
      <section className="py-12 px-4 sm:px-6 relative bg-[#EBF2FA]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Phone Card */}
          <div className="neu-raised-lg rounded-3xl p-8 sm:p-10 border border-white/60 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl neu-pressed flex items-center justify-center text-[#064789]">
                <Phone className="w-7 h-7 text-[#064789]" />
              </div>

              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#427AA1]">
                  DIRECT TELEPHONE
                </span>
                <h3 className="text-3xl font-black text-[#064789] mt-1">
                  CALL THE SHOP
                </h3>
              </div>

              <p className="text-sm text-[#064789]/80 leading-relaxed">
                Speak directly with our team on Fore Street for repair estimates, accessory stock checks, and general device advice.
              </p>

              <div className="text-2xl font-black text-[#064789]">
                {BUSINESS_DATA.phoneDisplay}
              </div>
            </div>

            <a
              href={`tel:${BUSINESS_DATA.phone}`}
              className="w-full py-4 px-6 rounded-2xl text-xs font-extrabold neu-btn-primary flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#A5BE00]" />
              <span>CALL NOW ({BUSINESS_DATA.phoneDisplay})</span>
            </a>
          </div>

          {/* Location Card */}
          <div className="neu-raised-lg rounded-3xl p-8 sm:p-10 border border-white/60 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl neu-pressed flex items-center justify-center text-[#064789]">
                <MapPin className="w-7 h-7 text-[#679436]" />
              </div>

              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#427AA1]">
                  VISIT IN PERSON
                </span>
                <h3 className="text-3xl font-black text-[#064789] mt-1">
                  FORE STREET STORE
                </h3>
              </div>

              <div className="text-sm text-[#064789] font-bold leading-relaxed space-y-1">
                <p>166 Fore Street</p>
                <p>Edmonton, London N18 2JB</p>
                <p>United Kingdom</p>
              </div>
            </div>

            <a
              href={BUSINESS_DATA.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 px-6 rounded-2xl text-xs font-extrabold neu-btn-secondary flex items-center justify-center gap-2"
            >
              <Navigation className="w-4 h-4 text-[#679436]" />
              <span>OPEN IN GOOGLE MAPS</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

        </div>
      </section>

      {/* Embedded Location Panel */}
      <LocationSection />

      {/* CTA */}
      <CTA />
    </>
  );
}
