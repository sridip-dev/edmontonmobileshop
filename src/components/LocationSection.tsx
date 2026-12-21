import { motion } from 'framer-motion';
import { MapPin, Phone } from 'lucide-react';
import { BUSINESS_DATA } from '../data/business';

export function LocationSection() {
  return (
    <section className="py-20 px-4 sm:px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="neu-raised-lg rounded-3xl p-8 sm:p-12 border border-white/60 relative overflow-hidden bg-[#EBF2FA]">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Location Copy & NAP */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#064789] tracking-tight leading-[1.1]">
                FIND US ON FORE STREET
              </h2>

              <p className="text-sm md:text-base text-[#064789]/80 leading-relaxed max-w-xl">
                Conveniently located in Edmonton, London. Drop by for immediate mobile phone repairs, screen guard replacements, fast chargers, and protective cases.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                
                <div className="neu-pressed rounded-2xl p-5 space-y-2 border border-white/40">
                  <div className="flex items-center gap-2 text-xs font-black text-[#064789] uppercase tracking-wider">
                    <MapPin className="w-4 h-4 text-[#A5BE00]" />
                    <span>Store Address</span>
                  </div>
                  <p className="text-sm text-[#064789] font-bold leading-snug">
                    166 Fore Street<br />
                    Edmonton, London<br />
                    N18 2JB, United Kingdom
                  </p>
                </div>

                <div className="neu-pressed rounded-2xl p-5 space-y-2 border border-white/40">
                  <div className="flex items-center gap-2 text-xs font-black text-[#064789] uppercase tracking-wider">
                    <Phone className="w-4 h-4 text-[#679436]" />
                    <span>Direct Shop Line</span>
                  </div>
                  <a
                    href={`tel:${BUSINESS_DATA.phone}`}
                    className="text-base text-[#064789] font-black hover:text-[#427AA1] transition-colors block"
                  >
                    {BUSINESS_DATA.phoneDisplay}
                  </a>
                  <p className="text-xs text-[#064789]/70 font-medium">
                    Call for repair availability & accessory stock
                  </p>
                </div>

              </div>
            </div>

            {/* Right Interactive Embedded Google Maps Iframe */}
            <div className="lg:col-span-5 h-full">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="neu-raised rounded-3xl p-3 border border-white/60 overflow-hidden shadow-lg h-full min-h-[340px]"
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2477.532971242201!2d-0.0645236!3d51.613445399999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761f0059954361%3A0xb13b9521188eb953!2sEdmonton%20Mobile%20shop%20%26%20pound%20store!5e0!3m2!1sen!2sin!4v1790869190569!5m2!1sen!2sin"
                  className="w-full h-full min-h-[320px] rounded-2xl border-0 shadow-inner"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  title="Edmonton Mobile Shop Location Map"
                />
              </motion.div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
