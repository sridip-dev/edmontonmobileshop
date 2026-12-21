import { SEO } from '../components/SEO';
import { StructuredData } from '../components/StructuredData';
import { SEO_CONFIG } from '../seo/seoConfig';
import { ServiceList } from '../components/ServiceList';
import { BrandWall } from '../components/BrandWall';
import { LocationSection } from '../components/LocationSection';
import { CTA } from '../components/CTA';

export function ServicesPage() {
  return (
    <>
      <SEO seo={SEO_CONFIG.services} />
      <StructuredData pageType="Services" />

      {/* Hero Header */}
      <section className="pt-32 md:pt-40 pb-12 px-4 sm:px-6 relative">
        <div className="max-w-7xl mx-auto space-y-4">
          <h1 className="text-4xl sm:text-6xl font-black text-[#064789] tracking-tight leading-[1.02]">
            MOBILE REPAIRS & ACCESSORIES <br />
            IN EDMONTON
          </h1>

          <p className="text-base sm:text-lg text-[#064789]/80 max-w-2xl leading-relaxed">
            Discover our complete range of smartphone repair solutions, screen protector fitting, chargers, cables, protective covers, and technical support on Fore Street.
          </p>
        </div>
      </section>

      {/* Complete Interactive Service List */}
      <ServiceList />

      {/* Brand Wall */}
      <BrandWall />

      {/* Location */}
      <LocationSection />

      {/* CTA */}
      <CTA />
    </>
  );
}
