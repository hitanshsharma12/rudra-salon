"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Clock, Phone, Award } from "lucide-react";

const highlights = [
  { icon: Award, label: "Premium Experience", desc: "5+ years of styling excellence" },
  { icon: MapPin, label: "Rohru, HP", desc: "Ward No. 3, near Ramleela Ground" },
  { icon: Clock, label: "Mon–Sun", desc: "9:00 AM – 8:30 PM" },
  { icon: Phone, label: "Call Us", desc: "+91 70878 50009" },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-28 px-4 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gold-500/3 blur-[150px] pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              className="font-accent text-xs text-gold-400 tracking-[0.4em] uppercase mb-4"
            >
              ✦ Our Story ✦
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="font-display text-5xl md:text-6xl text-cream font-bold mb-6 leading-tight"
            >
              Where Beauty
              <br />
              <span className="gold-shimmer italic">Meets Art</span>
            </motion.h2>
            <div className="divider mb-8" style={{ margin: "0 0 2rem 0" }} />
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="font-body text-cream/60 text-lg leading-relaxed mb-6"
            >
              Rudra Salon is Rohru's premier destination for luxury hair and beauty services.
              Nestled in the scenic valleys of Himachal Pradesh, we bring world-class grooming
              to the mountains with passion and precision.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="font-body text-cream/60 text-lg leading-relaxed mb-10"
            >
              Our team of skilled stylists blend modern techniques with an understanding
              of your unique beauty. Every visit is a personalized experience crafted just for you.
            </motion.p>
            <motion.a
              href="#booking"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
              className="btn-gold relative z-10 inline-block px-10 py-4 text-dark-900 font-accent text-sm tracking-[0.2em] uppercase font-bold rounded-sm"
            >
              <span className="relative z-10">Visit Us Today</span>
            </motion.a>
          </div>

          {/* Right: Info Cards */}
          <div className="grid grid-cols-2 gap-4">
            {highlights.map((h, i) => (
              <motion.div
                key={h.label}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="bg-dark-800 border border-gold-500/10 p-6 rounded-sm card-glow hover:border-gold-500/30 transition-all duration-500 group"
              >
                <div className="mb-4 w-12 h-12 border border-gold-500/30 flex items-center justify-center rounded-sm group-hover:border-gold-400/60 transition-colors">
                  <h.icon size={20} className="text-gold-400" />
                </div>
                <h4 className="font-accent text-sm text-cream tracking-wider mb-1">{h.label}</h4>
                <p className="font-body text-cream/50 text-sm">{h.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}