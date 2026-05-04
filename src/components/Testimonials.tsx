"use client";
import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Regular Client",
    text: "Absolutely love Rudra Salon! The haircut and styling were perfect. The staff is so professional and the ambience is amazing. Highly recommended to everyone in Rohru!",
    rating: 5,
  },
  {
    name: "Rahul Thakur",
    role: "Loyal Customer",
    text: "Best salon in Rohru without a doubt. Got a beard trim and facial — felt like a complete makeover. Great work and experience at the mall, highly recommended.",
    rating: 5,
  },
  {
    name: "Anita Verma",
    role: "Bridal Client",
    text: "They did my bridal makeup and hair. I looked stunning on my wedding day, all thanks to the expert team at Rudra Salon. Cannot thank them enough!",
    rating: 5,
  },
  {
    name: "Deepak Negi",
    role: "First-time Visit",
    text: "Visited for a haircut and hair color — both were done with great precision. The staff made me feel comfortable and the results exceeded my expectations.",
    rating: 4,
  },
  {
    name: "Sunita Chauhan",
    role: "Regular Client",
    text: "Premium quality services at fair prices. The facial treatment was so relaxing. Rudra Salon truly stands out in the region for their care and expertise.",
    rating: 5,
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  return (
    <section id="testimonials" className="relative py-28 px-4 bg-dark-800/30 overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gold-500/4 blur-[120px]" />

      <div ref={ref} className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="font-accent text-xs text-gold-400 tracking-[0.4em] uppercase mb-4"
          >
            ✦ Client Love ✦
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-display text-5xl md:text-6xl text-cream font-bold mb-4"
          >
            What They <span className="gold-shimmer italic">Say</span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="divider"
          />
        </div>

        {/* Testimonial Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="relative"
        >
          <div className="bg-dark-800 border border-gold-500/15 p-10 md:p-14 rounded-sm relative overflow-hidden">
            {/* Quote decoration */}
            <div className="absolute top-6 left-8 font-display text-[8rem] leading-none text-gold-500/10 select-none">
              "
            </div>
            <div className="absolute bottom-0 right-0 w-32 h-32 border-b border-r border-gold-500/10" />

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4 }}
                className="relative z-10"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                    <Star key={i} size={16} className="fill-gold-400 text-gold-400" />
                  ))}
                </div>

                <p className="font-body text-cream/80 text-xl md:text-2xl leading-relaxed italic mb-8">
                  "{testimonials[current].text}"
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center font-display text-dark-900 font-bold text-lg">
                    {testimonials[current].name[0]}
                  </div>
                  <div>
                    <div className="font-accent text-cream text-sm tracking-wider">
                      {testimonials[current].name}
                    </div>
                    <div className="font-body text-cream/40 text-xs mt-0.5">
                      {testimonials[current].role}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-6 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 border border-gold-500/30 flex items-center justify-center text-cream/50 hover:text-gold-400 hover:border-gold-400/60 transition-all duration-300 rounded-sm"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`transition-all duration-300 rounded-full ${
                    i === current ? "w-6 h-2 bg-gold-400" : "w-2 h-2 bg-cream/20"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-12 h-12 border border-gold-500/30 flex items-center justify-center text-cream/50 hover:text-gold-400 hover:border-gold-400/60 transition-all duration-300 rounded-sm"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}