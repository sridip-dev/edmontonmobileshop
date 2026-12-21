import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { BUSINESS_DATA } from '../data/business';

export function Testimonials() {
  return (
    <section className="py-20 px-4 sm:px-6 relative bg-[#EBF2FA]">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="mb-14 space-y-3 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#064789] tracking-tight">
            CUSTOMER FEEDBACK
          </h2>

          <p className="text-sm text-[#064789]/80 leading-relaxed">
            Real feedback from local customers visiting Edmonton Mobile Shop at 166 Fore Street, Edmonton, London.
          </p>
        </div>

        {/* Clean Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {BUSINESS_DATA.testimonials.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="neu-raised neu-quote-card rounded-3xl p-6 border border-white/60 flex flex-col justify-between space-y-4 bg-white/40 group cursor-pointer"
            >
              <div className="space-y-3">
                {/* Header: Business Name & Timing */}
                <div className="flex items-center justify-between gap-2 border-b border-[#064789]/10 pb-3">
                  <span className="text-xs font-bold text-[#679436] uppercase tracking-wide">
                    {item.businessName}
                  </span>
                  <span className="text-xs font-bold text-[#427AA1]">
                    {item.date}
                  </span>
                </div>

                {/* 5-Star Rating */}
                <div className="flex items-center gap-1 pt-1">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>

                {/* Review Text ("few words") */}
                <p className="text-sm font-medium text-[#064789]/90 leading-relaxed italic pr-8">
                  "{item.comment}"
                </p>
              </div>

              {/* User Name */}
              <div className="pt-3 border-t border-[#064789]/10">
                <h3 className="text-base font-black text-[#064789]">
                  {item.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
