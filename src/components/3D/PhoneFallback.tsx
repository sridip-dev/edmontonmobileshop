import { BUSINESS_DATA } from '../../data/business';
import { Smartphone, Shield } from 'lucide-react';

export function PhoneFallback() {
  return (
    <div className="w-full h-full min-h-[380px] md:min-h-[480px] flex items-center justify-center relative p-6">
      {/* Neumorphic Circular Base */}
      <div className="absolute w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] md:w-[420px] md:h-[420px] rounded-full neu-raised-lg flex items-center justify-center pointer-events-none">
        <div className="w-[200px] h-[200px] sm:w-[260px] sm:h-[260px] rounded-full neu-pressed flex items-center justify-center opacity-80">
          <div className="w-[120px] h-[120px] sm:w-[160px] sm:h-[160px] rounded-full bg-gradient-to-br from-[#064789]/10 to-[#A5BE00]/20 blur-xl" />
        </div>
      </div>

      {/* Hero Phone Card Fallback */}
      <div className="relative z-10 w-full max-w-[280px] sm:max-w-[320px] neu-raised rounded-3xl p-6 border border-white/60 text-center flex flex-col items-center shadow-xl">
        <div className="w-20 h-20 rounded-2xl neu-pressed flex items-center justify-center mb-4 p-2">
          <img 
            src={BUSINESS_DATA.logo} 
            alt={BUSINESS_DATA.name}
            className="w-14 h-14 object-contain rounded-xl"
          />
        </div>

        <h3 className="font-extrabold text-xl text-[#064789] mb-1">
          Premium Repair & Tech
        </h3>
        
        <p className="text-xs text-[#064789]/75 mb-5 leading-relaxed">
          Expert Smartphone Repairs, Screen Protection & High-Grade Accessories
        </p>

        <div className="grid grid-cols-2 gap-3 w-full text-left">
          <div className="neu-pressed rounded-xl p-3 flex flex-col justify-between">
            <Smartphone className="w-5 h-5 text-[#064789] mb-1" />
            <span className="text-[11px] font-bold text-[#064789]">Repairs</span>
          </div>
          <div className="neu-pressed rounded-xl p-3 flex flex-col justify-between">
            <Shield className="w-5 h-5 text-[#679436] mb-1" />
            <span className="text-[11px] font-bold text-[#064789]">Protection</span>
          </div>
        </div>
      </div>
    </div>
  );
}
