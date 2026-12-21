import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Wrench, 
  Shield, 
  Smartphone, 
  ShoppingBag, 
  Cable, 
  BatteryCharging, 
  Phone, 
  ArrowRight, 
  CheckCircle2,
  ShieldCheck
} from 'lucide-react';
import type { ServiceItem } from '../data/business';
import { BUSINESS_DATA } from '../data/business';

const ICON_MAP: Record<string, any> = {
  Wrench,
  Shield,
  Smartphone,
  ShoppingBag,
  Cable,
  BatteryCharging,
  Phone,
  ShieldCheck
};

export function ServiceList() {
  const [activeServiceId, setActiveServiceId] = useState<string>(BUSINESS_DATA.services[0].id);

  const activeService = BUSINESS_DATA.services.find(s => s.id === activeServiceId) || BUSINESS_DATA.services[0];
  const ActiveIcon = ICON_MAP[activeService.iconName] || Smartphone;

  return (
    <section className="py-20 px-4 sm:px-6 relative bg-[#EBF2FA]">
      <div className="max-w-7xl mx-auto">
        
        {/* Editorial Section Header */}
        <div className="mb-16 space-y-3">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#064789] tracking-tight leading-[1.1] max-w-2xl">
              MOBILE REPAIRS & EVERYDAY ESSENTIALS
            </h2>
            <p className="text-sm md:text-base text-[#064789]/80 max-w-md leading-relaxed font-normal">
              Practical smartphone repair support, screen protection fitting, and durable charging gear on Fore Street, Edmonton.
            </p>
          </div>
        </div>

        {/* Desktop Sticky 2-Column Editorial Service Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column - Sticky Featured Surface (Desktop) */}
          <div className="hidden lg:block lg:col-span-5 sticky top-28">
            <div className="neu-raised-lg rounded-3xl p-8 border border-white/60 space-y-6">
              
              <div className="flex items-center justify-between">
                <span className="text-4xl font-black text-[#A5BE00] font-mono">
                  {activeService.number}
                </span>
                <div className="w-14 h-14 rounded-2xl neu-pressed flex items-center justify-center text-[#064789]">
                  <ActiveIcon className="w-7 h-7" />
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-black text-[#064789]">
                  {activeService.title}
                </h3>
                <p className="text-sm text-[#064789]/80 leading-relaxed">
                  {activeService.fullDesc}
                </p>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-[#064789]/10">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#427AA1]">
                  Key Service Highlights
                </span>
                {activeService.features.map((feat, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs font-bold text-[#064789]">
                    <CheckCircle2 className="w-4 h-4 text-[#679436] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <a
                  href={`tel:${BUSINESS_DATA.phone}`}
                  className="w-full py-3.5 px-6 rounded-2xl text-xs font-black neu-btn-primary flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#A5BE00]" />
                  <span>INQUIRE ABOUT THIS SERVICE</span>
                </a>
              </div>

            </div>
          </div>

          {/* Right Column - Scrolling Service Rows */}
          <div className="lg:col-span-7 space-y-4">
            {BUSINESS_DATA.services.map((service: ServiceItem) => {
              const Icon = ICON_MAP[service.iconName] || Smartphone;
              const isActive = service.id === activeServiceId;

              return (
                <motion.div
                  key={service.id}
                  layout
                  onMouseEnter={() => {
                    if (window.innerWidth >= 1024) {
                      setActiveServiceId(service.id);
                    }
                  }}
                  onClick={() => {
                    setActiveServiceId(prev => prev === service.id ? '' : service.id);
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className={`cursor-pointer rounded-2xl p-6 transition-all duration-300 border ${
                    isActive
                      ? 'neu-raised-lg border-[#427AA1]/40 bg-white/80 shadow-md'
                      : 'neu-raised border-white/40 hover:bg-white/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    
                    <div className="flex items-center gap-4 sm:gap-6">
                      <span className={`text-2xl sm:text-3xl font-black font-mono transition-colors ${
                        isActive ? 'text-[#064789]' : 'text-[#427AA1]/60'
                      }`}>
                        {service.number}
                      </span>

                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                        isActive ? 'neu-pressed text-[#064789]' : 'bg-[#EBF2FA] text-[#427AA1]'
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>

                      <div>
                        <h3 className="text-lg sm:text-xl font-extrabold text-[#064789]">
                          {service.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#064789]/70 line-clamp-1 mt-0.5">
                          {service.shortDesc}
                        </p>
                      </div>
                    </div>

                    <div className={`p-2.5 rounded-xl transition-all duration-300 ${
                      isActive ? 'bg-[#064789] text-white rotate-90 lg:rotate-0' : 'text-[#064789]/60'
                    }`}>
                      <ArrowRight className="w-4 h-4" />
                    </div>

                  </div>

                  {/* Mobile Accordion Details with Smooth AnimatePresence */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        key="accordion-content"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:hidden overflow-hidden"
                      >
                        <div className="mt-4 pt-4 border-t border-[#064789]/10 space-y-3">
                          <p className="text-xs text-[#064789]/80 leading-relaxed">
                            {service.fullDesc}
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                            {service.features.map((feat, i) => (
                              <div key={i} className="flex items-center gap-2 text-xs font-semibold text-[#064789]">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#679436] shrink-0" />
                                <span>{feat}</span>
                              </div>
                            ))}
                          </div>

                          <div className="pt-2">
                            <a
                              href={`tel:${BUSINESS_DATA.phone}`}
                              onClick={(e) => e.stopPropagation()}
                              className="w-full py-2.5 px-4 rounded-xl text-xs font-bold neu-btn-primary flex items-center justify-center gap-2"
                            >
                              <Phone className="w-3.5 h-3.5 text-[#A5BE00]" />
                              <span>CALL FOR REPAIR QUOTE</span>
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}

