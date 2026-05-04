"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Scissors, Sparkles, Wind, Star, Droplets, Crown } from "lucide-react";

const services = [
  {
    icon: Scissors,
    title: "Hair Cutting & Styling",
    desc: "Precision cuts tailored to your face shape and personality.",
    price: "₹200 onwards",
  },
  {
    icon: Crown,
    title: "Bridal Grooming",
    desc: "Complete bridal packages for your special day.",
    price: "₹3000 onwards",
  },
  {
    icon: Sparkles,
    title: "Hair Coloring",
    desc: "Global color, highlights, balayage, ombre.",
    price: "₹800 onwards",
  },
  {
    icon: Droplets,
    title: "Facials & Skincare",
    desc: "Rejuvenating facial treatments.",
    price: "₹500 onwards",
  },
  {
    icon: Wind,
    title: "Hair Treatments",
    desc: "Keratin, smoothening, repair treatments.",
    price: "₹1000 onwards",
  },
  {
    icon: Star,
    title: "Beard Grooming",
    desc: "Beard shaping & grooming services.",
    price: "₹150 onwards",
  },
];

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="relative py-28 px-4 overflow-hidden">
      <div ref={ref} className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="font-accent text-xs text-gold-400 tracking-[0.4em] uppercase mb-4"
          >
            ✦ What We Offer ✦
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="font-display text-5xl text-cream font-bold"
          >
            Our <span className="gold-shimmer italic">Services</span>
          </motion.h2>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="bg-dark-800 border border-gold-500/10 p-6"
            >
              <s.icon className="text-gold-400 mb-4" />
              <h3 className="text-cream font-bold mb-2">{s.title}</h3>
              <p className="text-cream/60 text-sm mb-3">{s.desc}</p>
              <span className="text-gold-400 text-xs">{s.price}</span>
            </motion.div>
          ))}
        </div>

        {/* CTA FIXED */}
        <div className="text-center mt-12">
          <a
            href="#booking"
            className="btn-gold inline-block px-10 py-4 text-dark-900 font-bold uppercase text-sm"
          >
            Book A Service
          </a>
        </div>

      </div>
    </section>
  );
}