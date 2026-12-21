import { motion } from 'framer-motion';
import { BUSINESS_DATA } from '../data/business';
import { ShieldCheck } from 'lucide-react';

export function BusinessCardSection() {
  return (
    <section className="py-16 px-4 sm:px-6 relative bg-[#EBF2FA]">
      <div className="max-w-7xl mx-auto">
        <div className="neu-raised-lg rounded-3xl p-8 sm:p-12 border border-white/60 bg-white/40">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Image Frame for Business Card */}
            <div className="lg:col-span-6 flex justify-center">
              <motion.div
                initial={{ opacity: 0, rotate: -2, scale: 0.95 }}
                whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="neu-raised rounded-2xl p-4 border border-white/80 max-w-md w-full shadow-xl bg-white"
              >
                <img
                  src={BUSINESS_DATA.businessCard}
                  alt="Edmonton Mobile Shop Official Business Card"
                  className="w-full h-auto object-contain rounded-xl"
                />
              </motion.div>
            </div>

            {/* Right Narrative Copy */}
            <div className="lg:col-span-6 space-y-5">
              <h3 className="text-2xl sm:text-3xl font-black text-[#064789] tracking-tight">
                ESTABLISHED LOCAL RETAIL PRESENCE
              </h3>

              <p className="text-sm text-[#064789]/80 leading-relaxed">
                Edmonton Mobile Shop is a trusted independent local mobile phone service provider on Fore Street. Our shop offers on-site repairs, device accessories, and friendly face-to-face technical support for the Edmonton community.
              </p>

              <div className="pt-2 space-y-2.5">
                <div className="flex items-center gap-3 text-xs font-bold text-[#064789]">
                  <ShieldCheck className="w-4 h-4 text-[#A5BE00]" />
                  <span>166 Fore Street, Edmonton, London N18 2JB</span>
                </div>
                <div className="flex items-center gap-3 text-xs font-bold text-[#064789]">
                  <ShieldCheck className="w-4 h-4 text-[#A5BE00]" />
                  <span>Direct Customer Support Line: 020 8807 9972</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
