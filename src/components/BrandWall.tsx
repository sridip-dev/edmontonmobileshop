import { motion } from 'framer-motion';
import { BUSINESS_DATA } from '../data/business';
import { CheckCircle2 } from 'lucide-react';

export function BrandWall() {
  return (
    <section className="py-20 px-4 sm:px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Editorial Heading & Context */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#064789] tracking-tight leading-[1.1]">
              SUPPORTING POPULAR SMARTPHONE BRANDS
            </h2>

            <p className="text-sm md:text-base text-[#064789]/80 leading-relaxed">
              We supply precision-fit screen protectors, chargers, heavy-duty covers, and expert repairs for a broad range of iOS and Android smartphones on Fore Street.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-xs font-bold text-[#064789]">
                <CheckCircle2 className="w-4 h-4 text-[#A5BE00] shrink-0" />
                <span>Screen guards & tempered glass for curved & flat displays</span>
              </div>
              <div className="flex items-center gap-3 text-xs font-bold text-[#064789]">
                <CheckCircle2 className="w-4 h-4 text-[#A5BE00] shrink-0" />
                <span>Fast wall chargers & reinforced cables (USB-C & Lightning)</span>
              </div>
              <div className="flex items-center gap-3 text-xs font-bold text-[#064789]">
                <CheckCircle2 className="w-4 h-4 text-[#A5BE00] shrink-0" />
                <span>Drop-tested protective covers & slim silicone cases</span>
              </div>
            </div>
          </div>

          {/* Right Brand Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {BUSINESS_DATA.brands.map((brand, idx) => (
                <motion.div
                  key={brand.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  className="neu-raised rounded-2xl p-5 flex flex-col items-center justify-center text-center group border border-white/50 min-h-[120px]"
                >
                  <div className="w-16 h-16 flex items-center justify-center">
                    <img
                      src={brand.logo}
                      alt={`${brand.name} logo`}
                      className="max-w-full max-h-full object-contain filter group-hover:drop-shadow-md transition-all duration-300"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
