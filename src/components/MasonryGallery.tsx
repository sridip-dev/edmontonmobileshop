import { useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import type { GalleryItem } from '../data/business';
import { BUSINESS_DATA } from '../data/business';
import { GalleryLightbox } from './GalleryLightbox';

interface MasonryGalleryProps {
  limit?: number;
  showCategoryFilter?: boolean;
}

export function MasonryGallery({ limit, showCategoryFilter = false }: MasonryGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Showcase', 'Interior', 'Exterior'];

  let items = BUSINESS_DATA.gallery;
  if (activeCategory !== 'All') {
    items = items.filter(item => item.category === activeCategory);
  }
  if (limit) {
    items = items.slice(0, limit);
  }

  const handleNext = () => {
    setSelectedIndex((prev) => (prev !== null ? (prev + 1) % items.length : 0));
  };

  const handlePrev = () => {
    setSelectedIndex((prev) =>
      prev !== null ? (prev - 1 + items.length) % items.length : items.length - 1
    );
  };

  const selectedItem = selectedIndex !== null && items[selectedIndex] ? items[selectedIndex] : null;

  // Map each item to preserve its index in the current `items` array
  const indexedItems = items.map((item, originalIndex) => ({ item, originalIndex }));

  // Split into 3 columns for desktop masonry distribution
  const col1 = indexedItems.filter((_, i) => i % 3 === 0);
  const col2 = indexedItems.filter((_, i) => i % 3 === 1);
  const col3 = indexedItems.filter((_, i) => i % 3 === 2);

  const renderGalleryCard = ({ item, originalIndex }: { item: GalleryItem; originalIndex: number }, index: number) => (
    <motion.div
      key={item.id}
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      onClick={() => setSelectedIndex(originalIndex)}
      className="neu-raised rounded-3xl p-3 mb-6 cursor-pointer group relative overflow-hidden border border-white/50 hover:border-[#427AA1]/40 transition-all duration-300"
    >
      <div className="relative rounded-2xl overflow-hidden bg-black/5">
        <img
          src={item.src}
          alt={item.title}
          loading="lazy"
          className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-106"
        />

        {/* Crisp Non-Blur Hover Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#064789]/90 via-[#064789]/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-between p-5">
          {/* Floating Top-Right Action Icon */}
          <div className="flex justify-end transform -translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
            <div className="w-10 h-10 rounded-xl bg-white/90 text-[#064789] flex items-center justify-center shadow-md">
              <Maximize2 className="w-4 h-4" />
            </div>
          </div>

          {/* Bottom Slide-up Title & Category */}
          <div className="transform translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#A5BE00] block mb-1">
              {item.category}
            </span>
            <h4 className="text-sm font-extrabold text-white leading-snug drop-shadow-xs">
              {item.title}
            </h4>
          </div>
        </div>

      </div>
    </motion.div>
  );

  return (
    <section className="py-16 px-4 sm:px-6 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Category Filters */}
        {showCategoryFilter && (
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setSelectedIndex(null);
                }}
                className={`px-5 py-2.5 rounded-full text-xs font-extrabold transition-all ${
                  activeCategory === cat
                    ? 'bg-[#064789] text-white shadow-md'
                    : 'neu-btn-secondary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Desktop 3-Column Masonry Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6">
          <div className="flex flex-col">{col1.map((entry, idx) => renderGalleryCard(entry, idx))}</div>
          <div className="flex flex-col">{col2.map((entry, idx) => renderGalleryCard(entry, idx))}</div>
          <div className="flex flex-col">{col3.map((entry, idx) => renderGalleryCard(entry, idx))}</div>
        </div>

        {/* Mobile / Small Tablet Stacked Layout */}
        <div className="grid md:hidden grid-cols-1 sm:grid-cols-2 gap-4">
          {indexedItems.map((entry, idx) => renderGalleryCard(entry, idx))}
        </div>

      </div>

      {/* Lightbox Modal with Full Section Cover Image & Prev/Next Controls */}
      <GalleryLightbox
        item={selectedItem}
        items={items}
        currentIndex={selectedIndex}
        onClose={() => setSelectedIndex(null)}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </section>
  );
}

