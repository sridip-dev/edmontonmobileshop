import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Phone, ChevronLeft, ChevronRight } from 'lucide-react';
import type { GalleryItem } from '../data/business';
import { BUSINESS_DATA } from '../data/business';

interface GalleryLightboxProps {
  item: GalleryItem | null;
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export function GalleryLightbox({
  item,
  items,
  currentIndex,
  onClose,
  onNext,
  onPrev,
}: GalleryLightboxProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };

    if (item) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose, onNext, onPrev]);

  return (
    <AnimatePresence>
      {item && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
          {/* Backdrop Blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#064789]/80 backdrop-blur-md cursor-pointer"
          />

          {/* Lightbox Dialog Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative z-10 w-full max-w-5xl max-h-[90vh] rounded-3xl bg-[#EBF2FA] border border-white/80 overflow-hidden flex flex-col md:flex-row shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)]"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-white/85 hover:bg-white text-[#064789] border border-white/80 transition-all shadow-md focus:outline-none hover:scale-105"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Image Cover Area (Fills edge-to-edge as cover image of the section) */}
            <div className="relative md:w-3/5 min-h-[320px] sm:min-h-[420px] md:min-h-[500px] bg-[#064789]/5 overflow-hidden flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.img
                  key={item.id}
                  src={item.src}
                  alt={item.title}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                  className="w-full h-full object-cover absolute inset-0"
                />
              </AnimatePresence>

              {/* Gradient edge shading for visual polish */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none" />

              {/* Counter Badge at bottom-left of cover image */}
              <div className="absolute bottom-4 left-4 z-20 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-bold border border-white/20">
                {currentIndex !== null ? currentIndex + 1 : 1} / {items.length}
              </div>

              {/* Previous & Next Navigation Buttons */}
              {items.length > 1 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onPrev();
                    }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/85 hover:bg-white text-[#064789] flex items-center justify-center shadow-xl border border-white/80 hover:scale-110 transition-all focus:outline-none"
                    aria-label="Previous Image"
                  >
                    <ChevronLeft className="w-6 h-6 -ml-0.5" />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onNext();
                    }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/85 hover:bg-white text-[#064789] flex items-center justify-center shadow-xl border border-white/80 hover:scale-110 transition-all focus:outline-none"
                    aria-label="Next Image"
                  >
                    <ChevronRight className="w-6 h-6 -mr-0.5" />
                  </button>
                </>
              )}
            </div>

            {/* Image Info & Context Side Panel */}
            <div className="md:w-2/5 p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-[#EBF2FA]">
              <div className="space-y-4">
                <span className="text-xs font-black uppercase tracking-widest text-[#679436] block">
                  {item.category}
                </span>

                <h3 className="text-2xl font-black text-[#064789]">
                  {item.title}
                </h3>

                <p className="text-sm text-[#064789]/80 leading-relaxed">
                  Real retail showcase from Edmonton Mobile Shop at 166 Fore Street, Edmonton, London N18 2JB. We provide mobile phone repairs, screen protection, chargers, and accessories.
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-[#064789]/10">
                <a
                  href={`tel:${BUSINESS_DATA.phone}`}
                  className="w-full py-3.5 px-5 rounded-2xl text-xs font-bold neu-btn-primary flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#A5BE00]" />
                  <span>CALL SHOP ABOUT THIS</span>
                </a>

                <a
                  href={BUSINESS_DATA.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-2xl text-xs font-bold neu-btn-secondary flex items-center justify-center gap-2"
                >
                  <MapPin className="w-4 h-4 text-[#679436]" />
                  <span>VISIT FORE STREET SHOP</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

