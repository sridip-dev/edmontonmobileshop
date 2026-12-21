import { Link } from 'react-router-dom';
import { Phone, MapPin, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { BUSINESS_DATA } from '../data/business';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#064789] text-white pt-16 pb-12 px-4 sm:px-6 relative overflow-hidden">
      {/* Subtle Background Glow Accents */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#427AA1]/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-[#A5BE00]/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          
          {/* Brand & Location Summary */}
          <div className="space-y-4 lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white/10 p-1.5 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                <img
                  src={BUSINESS_DATA.logo}
                  alt={BUSINESS_DATA.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-black text-xl text-white tracking-tight leading-none">
                  EDMONTON
                </span>
                <span className="text-xs font-bold tracking-widest text-[#A5BE00] uppercase">
                  MOBILE SHOP
                </span>
              </div>
            </div>

            <p className="text-sm text-white/80 leading-relaxed font-light">
              Mobile phone repairs, screen protection, chargers, and premium mobile phone accessories located on Fore Street, Edmonton, London.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs text-[#A5BE00] font-bold">
              <ShieldCheck className="w-4 h-4 text-[#A5BE00]" />
              <span>Independent Local Mobile Retailer</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#A5BE00] mb-4">
              Explore Pages
            </h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <Link to="/" className="text-white/80 hover:text-white transition-colors flex items-center gap-1.5">
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#427AA1]" /> Home
                </Link>
              </li>
              <li>
                <Link to="/about-us" className="text-white/80 hover:text-white transition-colors flex items-center gap-1.5">
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#427AA1]" /> About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-white/80 hover:text-white transition-colors flex items-center gap-1.5">
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#427AA1]" /> Services
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-white/80 hover:text-white transition-colors flex items-center gap-1.5">
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#427AA1]" /> Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact-us" className="text-white/80 hover:text-white transition-colors flex items-center gap-1.5">
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#427AA1]" /> Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Featured Services */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#A5BE00] mb-4">
              Core Services
            </h4>
            <ul className="space-y-2 text-xs text-white/80">
              {BUSINESS_DATA.services.map((svc) => (
                <li key={svc.id} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#679436]" />
                  <span>{svc.title}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Local Contact & NAP */}
          <div className="space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#A5BE00] mb-4">
              Visit The Shop
            </h4>

            <div className="space-y-3 text-sm text-white/80">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#A5BE00] shrink-0 mt-0.5" />
                <span>
                  166 Fore Street<br />
                  Edmonton, London N18 2JB<br />
                  United Kingdom
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#679436] shrink-0" />
                <a
                  href={`tel:${BUSINESS_DATA.phone}`}
                  className="hover:text-white font-bold transition-colors"
                >
                  {BUSINESS_DATA.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <a
                href={BUSINESS_DATA.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 text-white border border-white/20 flex items-center justify-center gap-1.5 transition-all"
              >
                <MapPin className="w-3.5 h-3.5 text-[#A5BE00]" />
                <span>GET DIRECTIONS</span>
              </a>
            </div>
          </div>
        </div>

        {/* Footer Legal & Copyright Divider */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <p>© {currentYear} Edmonton Mobile Shop. All rights reserved. 166 Fore Street, Edmonton, London N18 2JB.</p>
          
          <div className="flex items-center gap-6">
            <Link to="/terms-conditions" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
