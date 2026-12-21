import { SEO } from '../components/SEO';
import { StructuredData } from '../components/StructuredData';
import { SEO_CONFIG } from '../seo/seoConfig';
import { BUSINESS_DATA } from '../data/business';
import { ShieldCheck } from 'lucide-react';

export function PrivacyPage() {
  return (
    <>
      <SEO seo={SEO_CONFIG.privacy} />
      <StructuredData pageType="Standard" />

      <section className="pt-32 md:pt-40 pb-20 px-4 sm:px-6 relative">
        <div className="max-w-4xl mx-auto space-y-8">
          
          <div className="space-y-4">
            <h1 className="text-3xl sm:text-5xl font-black text-[#064789] tracking-tight">
              PRIVACY POLICY
            </h1>

            <p className="text-xs text-[#064789]/60 font-semibold">
              Last updated: October 2026 · Edmonton Mobile Shop (166 Fore Street, Edmonton, London N18 2JB)
            </p>
          </div>

          <div className="neu-raised-lg rounded-3xl p-8 sm:p-12 border border-white/60 space-y-8 text-sm text-[#064789]/85 leading-relaxed">
            
            <div className="p-4 rounded-2xl neu-pressed flex items-start gap-3 text-xs border border-white/40">
              <ShieldCheck className="w-4 h-4 text-[#679436] shrink-0 mt-0.5" />
              <span>
                <strong>Commitment to Privacy:</strong> Edmonton Mobile Shop respects your privacy and is committed to protecting personal data under the UK General Data Protection Regulation (UK GDPR).
              </span>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-black text-[#064789]">1. Information We Collect</h2>
              <p>
                When you contact Edmonton Mobile Shop by telephone ({BUSINESS_DATA.phoneDisplay}) or visit our store, we may receive basic contact information (such as your name and phone number) necessary to address your service or repair inquiry.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-black text-[#064789]">2. Use of Information</h2>
              <p>
                Any information provided is used exclusively to assist with your repair order, answer product questions, or communicate shop updates. We do not sell, trade, or rent personal information to third parties.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-black text-[#064789]">3. Third-Party Services & Maps</h2>
              <p>
                Our website links to third-party services such as Google Maps for directions. Interacting with Google Maps is governed by Google’s respective privacy policy.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-black text-[#064789]">4. Your Data Rights</h2>
              <p>
                Under UK data protection law, you have rights to request access to, correction of, or deletion of personal information held by us regarding your repair requests.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-black text-[#064789]">5. Contacting Our Data Controller</h2>
              <p>
                If you have questions about this Privacy Policy, please contact Edmonton Mobile Shop at 166 Fore Street, Edmonton, London N18 2JB or call us on <strong>{BUSINESS_DATA.phoneDisplay}</strong>.
              </p>
            </div>

          </div>

        </div>
      </section>
    </>
  );
}
