import { SEO } from '../components/SEO';
import { StructuredData } from '../components/StructuredData';
import { SEO_CONFIG } from '../seo/seoConfig';
import { MasonryGallery } from '../components/MasonryGallery';
import { CTA } from '../components/CTA';

export function GalleryPage() {
  return (
    <>
      <SEO seo={SEO_CONFIG.gallery} />
      <StructuredData pageType="Gallery" />

      {/* Hero Header */}
      <section className="pt-32 md:pt-40 pb-12 px-4 sm:px-6 relative">
        <div className="max-w-7xl mx-auto space-y-4 text-center">
          <h1 className="text-4xl sm:text-6xl font-black text-[#064789] tracking-tight leading-[1.02]">
            STORE & SHOWCASE GALLERY
          </h1>

          <p className="text-base sm:text-lg text-[#064789]/80 max-w-2xl mx-auto leading-relaxed">
            Explore authentic photographs of Edmonton Mobile Shop, our Fore Street storefront, stock showcases, and accessory displays.
          </p>
        </div>
      </section>

      {/* Full Interactive Masonry Gallery */}
      <MasonryGallery showCategoryFilter={true} />

      {/* CTA */}
      <CTA />
    </>
  );
}
