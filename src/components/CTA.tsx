import { motion } from 'framer-motion';
import { Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { BUSINESS_DATA } from '../data/business';

export function CTA() {
  return (
    <section className="cta-blob-surface py-24 px-4 sm:px-6 text-white overflow-hidden">
      {/* Subtle Architectural Dot Pattern */}
      <div
        className="absolute inset-0 opacity-[0.12] pointer-events-none z-0"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.65) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Mid-ground Colourful Organic Accent Blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[280px] rounded-[60%_40%_50%_50%/40%_60%_40%_60%] bg-gradient-to-r from-[#38BDF8]/25 via-[#A5BE00]/20 to-[#F59E0B]/25 blur-3xl pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="cta-card-blobs rounded-[32px] p-8 sm:p-14 lg:p-16 border border-white/25 max-w-4xl mx-auto text-center shadow-[0_24px_60px_rgba(2,18,38,0.32)]"
        >
          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-[1.04]">
              NEED HELP WITH YOUR PHONE?
            </h2>

            <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl mx-auto font-normal">
              Visit Edmonton Mobile Shop on Fore Street, Edmonton, London N18 2JB for screen protection fitting, phone repairs, fast chargers, and accessories.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`tel:${BUSINESS_DATA.phone}`}
                className="h-[52px] px-8 rounded-2xl text-xs sm:text-sm font-extrabold neu-btn-accent inline-flex items-center justify-center gap-2.5"
              >
                <Phone className="w-4 h-4 text-[#064789]" />
                <span>CALL THE SHOP</span>
              </a>

              <a
                href={BUSINESS_DATA.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-[52px] px-8 rounded-2xl text-xs sm:text-sm font-extrabold bg-white/15 hover:bg-white/25 text-white border border-white/30 inline-flex items-center justify-center gap-2.5 transition-all"
              >
                <MapPin className="w-4 h-4 text-[#A5BE00]" />
                <span>GET DIRECTIONS</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
