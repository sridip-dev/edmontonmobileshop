import { SEO } from '../components/SEO';
import { StructuredData } from '../components/StructuredData';
import { SEO_CONFIG } from '../seo/seoConfig';
import { BUSINESS_DATA } from '../data/business';
import { ShieldAlert } from 'lucide-react';

export function TermsPage() {
  return (
    <>
      <SEO seo={SEO_CONFIG.terms} />
      <StructuredData pageType="Standard" />

      <section className="pt-32 md:pt-40 pb-20 px-4 sm:px-6 relative">
        <div className="max-w-4xl mx-auto space-y-8">
          
          <div className="space-y-4">
            <h1 className="text-3xl sm:text-5xl font-black text-[#064789] tracking-tight">
              TERMS & CONDITIONS
            </h1>

            <p className="text-xs text-[#064789]/60 font-semibold">
              Last updated: October 2026 · Edmonton Mobile Shop (166 Fore Street, Edmonton, London N18 2JB)
            </p>
          </div>

          <div className="neu-raised-lg rounded-3xl p-8 sm:p-12 border border-white/60 space-y-8 text-sm text-[#064789]/85 leading-relaxed">
            
            <div className="p-4 rounded-2xl neu-pressed flex items-start gap-3 text-xs border border-white/40">
              <ShieldAlert className="w-4 h-4 text-[#A5BE00] shrink-0 mt-0.5" />
              <span>
                <strong>Notice:</strong> This document outlines general commercial terms for using the Edmonton Mobile Shop website and in-store retail services. It does not constitute formal legal advice.
              </span>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-black text-[#064789]">1. Website Usage</h2>
              <p>
                By accessing or browsing this website, you agree to comply with these terms. All contents including logos, graphics, text, and photos of Edmonton Mobile Shop are protected by copyright and intellectual property laws.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-black text-[#064789]">2. Retail Services & Repair Diagnostics</h2>
              <p>
                Edmonton Mobile Shop provides mobile phone repair support, screen protector installation, chargers, cables, and protective covers at our retail shop located at 166 Fore Street, Edmonton, London N18 2JB. All repair diagnostics and component replacements are evaluated in-person prior to completion.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-black text-[#064789]">3. Device & Customer Data Responsibility</h2>
              <p>
                Customers submitting devices for hardware inspection or repair are strongly advised to back up all personal data, photos, and files prior to handing over the device. Edmonton Mobile Shop is not responsible for data loss occurring during component repairs.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-black text-[#064789]">4. Accessories & Products</h2>
              <p>
                We stock third-party compatible mobile phone accessories, screen guards, chargers, and protective cases for popular smartphone brands (including Apple, Samsung, Google, Xiaomi, Motorola, Sony, OPPO, Nothing, HMD, Huawei). Product availability and pricing are subject to change.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-black text-[#064789]">5. Contact & Inquiries</h2>
              <p>
                For questions regarding our retail services, terms, or product availability, please visit us at 166 Fore Street, Edmonton, London N18 2JB or call us directly on <strong>{BUSINESS_DATA.phoneDisplay}</strong>.
              </p>
            </div>

          </div>

        </div>
      </section>
    </>
  );
}
