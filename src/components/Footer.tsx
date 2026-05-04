"use client";

import { Scissors, MessageCircle, Heart, MapPin } from "lucide-react";

const footerLinks = {
  Services: ["Hair Cutting", "Hair Coloring", "Bridal Grooming", "Facials", "Beard Grooming", "Hair Treatments"],
  Navigate: ["Home", "Services", "Gallery", "About Us", "Testimonials", "Book Now"],
};

export default function Footer() {
  return (
    <footer className="relative bg-dark-900 border-t border-gold-500/10 overflow-hidden">
      
      {/* Top gradient line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />

      {/* Marquee */}
      <div className="bg-dark-800/50 py-3 overflow-hidden border-b border-gold-500/10">
        <div className="flex animate-marquee whitespace-nowrap">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="font-accent text-xs tracking-[0.4em] text-gold-500/40 uppercase mx-8">
              ✦ Rudra Salon Rohru ✦ Premium Hair & Beauty ✦ Est. in Himachal Pradesh
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <Scissors className="text-gold-400 rotate-45" size={22} />
              <div>
                <span className="font-accent text-xl tracking-[0.2em] text-cream block leading-none">RUDRA</span>
                <span className="font-body text-[10px] tracking-[0.4em] text-gold-400 uppercase">
                  Salon & Style
                </span>
              </div>
            </div>

            <p className="font-body text-cream/50 text-sm leading-relaxed max-w-xs mb-6">
              Premium hair and beauty services in the heart of Rohru, Himachal Pradesh.
              Where every visit is a luxury experience.
            </p>

            {/* Only WhatsApp */}
            <div className="flex gap-3">
              <a
                href="https://wa.me/917018796714"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 border border-gold-500/20 flex items-center justify-center text-cream/50 hover:text-gold-400 hover:border-gold-400/50 transition-all duration-300 rounded-sm"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-accent text-xs text-gold-400 tracking-[0.3em] uppercase mb-6">
                {title}
              </h4>

              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                      className="font-body text-sm text-cream/50 hover:text-gold-300 transition-colors duration-300 flex items-center gap-2 group"
                    >
                      <span className="w-0 h-px bg-gold-400 group-hover:w-3 transition-all duration-300" />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-gold-500/10 flex flex-col md:flex-row justify-between items-center gap-4">
          
          <p className="font-body text-cream/30 text-xs flex items-center gap-1">
            <MapPin size={12} className="text-gold-500/50" />
            Ward No. 3, Near Ramleela Ground, Rohru, HP 171207
          </p>

          <p className="font-body text-cream/30 text-xs flex items-center gap-2">
            © {new Date().getFullYear()} Rudra Salon. Made with
            <Heart size={12} className="text-gold-500 fill-gold-500 inline" />
            in Himachal Pradesh
          </p>
        </div>
      </div>

      {/* Bottom line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
    </footer>
  );
}