import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { SEO_CONFIG } from '../seo/seoConfig';
import { BUSINESS_DATA } from '../data/business';
import { Smartphone, Home, Phone } from 'lucide-react';

export function NotFoundPage() {
  return (
    <>
      <SEO seo={SEO_CONFIG.notFound} />

      <section className="min-h-[85vh] flex items-center justify-center pt-32 pb-20 px-4 sm:px-6 relative">
        <div className="max-w-xl w-full text-center space-y-8 neu-raised-lg rounded-3xl p-10 sm:p-14 border border-white/60 bg-[#EBF2FA]">
          
          <div className="relative inline-flex items-center justify-center">
            <span className="text-8xl sm:text-9xl font-black text-[#064789]/10 font-mono tracking-tighter">
              404
            </span>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-2xl neu-pressed flex items-center justify-center text-[#064789]">
                <Smartphone className="w-8 h-8 text-[#A5BE00]" />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl font-black text-[#064789]">
              PAGE NOT FOUND
            </h1>
            <p className="text-sm text-[#064789]/80 leading-relaxed max-w-sm mx-auto">
              The page you're looking for could not be found or may have moved.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              to="/"
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl text-xs font-extrabold neu-btn-primary flex items-center justify-center gap-2"
            >
              <Home className="w-4 h-4 text-[#A5BE00]" />
              <span>BACK HOME</span>
            </Link>

            <a
              href={`tel:${BUSINESS_DATA.phone}`}
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl text-xs font-extrabold neu-btn-secondary flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#679436]" />
              <span>CONTACT SHOP</span>
            </a>
          </div>

        </div>
      </section>
    </>
  );
}
