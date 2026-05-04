"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Clock, Phone, Navigation } from "lucide-react";

const hours = [
  { day: "Monday – Friday", time: "9:00 AM – 8:30 PM" },
  { day: "Saturday", time: "9:00 AM – 8:30 PM" },
  { day: "Sunday", time: "10:00 AM – 7:00 PM" },
];

export default function Visit() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-28 px-4 bg-dark-800/20">
      <div ref={ref} className="max-w-7xl mx-auto">

        <div className="text-center mb-12">
          <motion.h2 className="text-cream text-5xl font-bold">
            Visit <span className="gold-shimmer">Rudra Salon</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* INFO */}
          <div className="space-y-6">

            <div className="bg-dark-800 p-6 flex gap-4 border border-gold-500/10">
              <MapPin className="text-gold-400" />
              <div>
                <h4 className="text-cream">Address</h4>
                <p className="text-cream/60 text-sm">
                  Rohru, Himachal Pradesh
                </p>
              </div>
            </div>

            {/* DIRECTIONS FIXED */}
            <a
              href="https://maps.google.com/?q=Rudra+Salon+Rohru"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 border border-gold-500/30 p-4 text-gold-400 hover:bg-gold-500/10"
            >
              <Navigation size={18} />
              Get Directions
            </a>

          </div>

          {/* MAP */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18..."
            width="100%"
            height="400"
            className="border border-gold-500/20"
          />

        </div>
      </div>
    </section>
  );
}