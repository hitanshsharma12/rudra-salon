"use client";
import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

// Using Unsplash placeholder images for salon
const galleryImages = [
  { id: 1, src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80", alt: "Hair styling", category: "Hair" },
  { id: 2, src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80", alt: "Salon interior", category: "Interior" },
  { id: 3, src: "https://images.unsplash.com/photo-1519735777090-ec97162dc266?w=600&q=80", alt: "Hair coloring", category: "Color" },
  { id: 4, src: "https://images.unsplash.com/photo-1582095133179-bfd08e2fo0a3?w=600&q=80", alt: "Beard grooming", category: "Grooming" },
  { id: 5, src: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=600&q=80", alt: "Facial treatment", category: "Skincare" },
  { id: 6, src: "https://images.unsplash.com/photo-1470259078422-826894b933aa?w=600&q=80", alt: "Bridal hair", category: "Bridal" },
  { id: 7, src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80", alt: "Modern haircut", category: "Hair" },
  { id: 8, src: "https://images.unsplash.com/photo-1500840216050-6ffa99d75160?w=600&q=80", alt: "Salon ambience", category: "Interior" },
];

export default function Gallery() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [selected, setSelected] = useState<typeof galleryImages[0] | null>(null);

  return (
    <section id="gallery" className="relative py-28 px-4 bg-dark-800/30">
      <div ref={ref} className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="font-accent text-xs text-gold-400 tracking-[0.4em] uppercase mb-4"
          >
            ✦ Our Work ✦
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-display text-5xl md:text-6xl text-cream font-bold mb-4"
          >
            Style <span className="gold-shimmer italic">Gallery</span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="divider"
          />
        </div>

        {/* Masonry Grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="break-inside-avoid cursor-pointer group relative overflow-hidden rounded-sm"
              onClick={() => setSelected(img)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-dark-900/0 group-hover:bg-dark-900/50 transition-all duration-500 flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 font-accent text-xs text-gold-400 tracking-widest uppercase transition-opacity duration-300 border border-gold-400/60 px-3 py-1">
                  {img.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-dark-900/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl max-h-[85vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selected.src.replace("w=600", "w=1200")}
                alt={selected.alt}
                className="max-h-[80vh] w-auto rounded-sm"
              />
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 bg-dark-900/80 text-cream p-2 rounded-full hover:text-gold-400 transition-colors"
              >
                <X size={20} />
              </button>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-dark-900/90 to-transparent p-6">
                <span className="font-accent text-xs text-gold-400 tracking-widest uppercase">{selected.category}</span>
                <p className="font-display text-cream text-lg mt-1">{selected.alt}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}