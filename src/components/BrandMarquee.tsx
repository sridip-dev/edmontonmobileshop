import { BUSINESS_DATA } from '../data/business';

export function BrandMarquee() {
  const brandList = [...BUSINESS_DATA.brands, ...BUSINESS_DATA.brands, ...BUSINESS_DATA.brands];

  return (
    <div className="w-full py-10 overflow-hidden neu-pressed my-8 relative">
      {/* Soft gradient edge fades */}
      <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-36 bg-gradient-to-r from-[#EBF2FA] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-36 bg-gradient-to-l from-[#EBF2FA] to-transparent z-10 pointer-events-none" />

      <div className="animate-marquee flex items-center gap-8 sm:gap-12">
        {brandList.map((brand, index) => (
          <div
            key={`${brand.name}-${index}`}
            className="group shrink-0 p-4 rounded-2xl neu-raised bg-[#EBF2FA] border border-white/60 hover:border-[#427AA1]/40 transition-all duration-300 flex items-center justify-center cursor-pointer shadow-sm hover:shadow-md"
          >
            <div className="w-[100px] h-[100px] flex items-center justify-center">
              <img
                src={brand.logo}
                alt={`${brand.name} logo`}
                className="w-[100px] h-[100px] object-contain filter grayscale contrast-75 opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:contrast-100 group-hover:saturate-150 group-hover:scale-110 transition-all duration-300"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

