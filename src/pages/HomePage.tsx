import { motion } from 'framer-motion';
import { SEO } from '../components/SEO';
import { StructuredData } from '../components/StructuredData';
import { SEO_CONFIG } from '../seo/seoConfig';
import { BUSINESS_DATA } from '../data/business';
import { PhoneCanvas } from '../components/3D/PhoneCanvas';
import { ServiceList } from '../components/ServiceList';
import { BrandWall } from '../components/BrandWall';
// import { BrandMarquee } from '../components/BrandMarquee';
import { BusinessCardSection } from '../components/BusinessCardSection';
import { Testimonials } from '../components/Testimonials';
import { MasonryGallery } from '../components/MasonryGallery';
import { LocationSection } from '../components/LocationSection';
import { CTA } from '../components/CTA';
import { Phone, MapPin, ArrowUpRight, Shield, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <>
      <SEO seo={SEO_CONFIG.home} />
      <StructuredData pageType="Home" />

      {/* ================= 01 HERO SECTION ================= */}
      <section className="pt-32 md:pt-40 pb-20 px-4 sm:px-6 relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Soft Neumorphic Environment Background Accents */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-[#427AA1]/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-[#A5BE00]/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Left Hero Editorial Headlines */}
            <div className="lg:col-span-7 space-y-6">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-[#064789] tracking-tight leading-[0.98]">
                MOBILE PHONE <br />
                <span className="text-[#427AA1]">REPAIRS &</span> <br />
                ACCESSORIES
              </h1>

              <p className="text-base sm:text-lg text-[#064789]/85 max-w-xl font-normal leading-relaxed">
                Mobile phone repairs, screen protection, accessories and charging essentials on Fore Street, Edmonton, London.
              </p>

              {/* Primary & Secondary Hero CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <a
                  href={`tel:${BUSINESS_DATA.phone}`}
                  className="px-8 py-4 rounded-2xl text-xs sm:text-sm font-extrabold neu-btn-primary flex items-center gap-2.5 shadow-lg"
                >
                  <Phone className="w-4 h-4 text-[#A5BE00]" />
                  <span>CALL THE SHOP</span>
                </a>

                <a
                  href={BUSINESS_DATA.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 rounded-2xl text-xs sm:text-sm font-extrabold neu-btn-secondary flex items-center gap-2.5"
                >
                  <MapPin className="w-4 h-4 text-[#679436]" />
                  <span>GET DIRECTIONS</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              {/* Trust Features */}
              <div className="pt-8 border-t border-[#064789]/10 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-bold text-[#064789]">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#679436]" />
                  <span>Screen Guard Fitting</span>
                </div>
                <div className="flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-[#427AA1]" />
                  <span>Hardware Repairs</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#A5BE00]" />
                  <span>Quality Accessories</span>
                </div>
              </div>

            </div>

            {/* Right 3D Interactive iPhone Hero Visual */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <PhoneCanvas />
            </div>

          </div>
        </div>
      </section>

      {/* ================= 02 BUSINESS INTRODUCTION ================= */}
      <section className="py-20 px-4 sm:px-6 relative bg-[#EBF2FA]">
        <div className="max-w-7xl mx-auto">
          <div className="neu-raised-lg rounded-3xl p-10 sm:p-16 border border-white/60 relative overflow-hidden">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#064789] tracking-tight leading-[1.05] max-w-4xl">
              LOCAL MOBILE SUPPORT. <br />
              EVERYDAY ESSENTIALS. <br />
              RIGHT ON FORE STREET
            </h2>

            <p className="text-base sm:text-xl text-[#064789]/80 mt-6 max-w-2xl leading-relaxed font-light">
              Edmonton Mobile Shop provides mobile phone repair support and everyday accessories for customers in Edmonton, London.
            </p>
          </div>
        </div>
      </section>

      {/* ================= 03 FEATURED REPAIR EXPERIENCE ================= */}
      <section className="py-20 px-4 sm:px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="neu-raised rounded-3xl p-4 border border-white/60 overflow-hidden shadow-xl"
              >
                <img
                  src="/gallery/shop_inside1.webp"
                  alt="Edmonton Mobile Shop Repair & Accessories Display"
                  className="w-full h-auto max-h-[460px] object-cover rounded-2xl"
                />
              </motion.div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#064789] tracking-tight leading-[1.1]">
                MOBILE PHONE REPAIRS IN EDMONTON
              </h2>

              <p className="text-sm md:text-base text-[#064789]/80 leading-relaxed">
                Whether you have a cracked smartphone screen, a battery that runs down quickly, or a broken charging port, our team on Fore Street provides fast repair solutions using quality parts.
              </p>

              <div className="pt-2">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-xs font-extrabold neu-btn-primary"
                >
                  <span>EXPLORE ALL SERVICES</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= 04 SERVICES ================= */}
      <ServiceList />

      {/* ================= 05 BRANDS ================= */}
      <BrandWall />
      {/* <BrandMarquee /> */}

      {/* ================= 06 LOCAL BUSINESS STORY ================= */}
      <BusinessCardSection />

      {/* ================= 07 TESTIMONIALS ================= */}
      <Testimonials />

      {/* ================= 08 MASONRY GALLERY PREVIEW ================= */}
      <section className="py-20 px-4 sm:px-6 relative">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl font-black text-[#064789]">
                STORE GALLERY & SHOWCASE
              </h2>
            </div>

            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold neu-btn-secondary"
            >
              <span>VIEW FULL GALLERY</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <MasonryGallery limit={6} />
        </div>
      </section>

      {/* ================= 09 LOCATION ================= */}
      <LocationSection />

      {/* ================= 10 FINAL CTA ================= */}
      <CTA />
    </>
  );
}
