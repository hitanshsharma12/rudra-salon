"use client";

import Link from "next/link";

const navLinks = ["Home", "Services", "Gallery", "About", "Testimonials", "Contact"];

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-dark-900/70 backdrop-blur-md border-b border-gold-500/10">
      
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <div className="font-accent text-gold-400 tracking-widest text-sm">
          RUDRA
        </div>

        {/* Links */}
        <nav className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <Link
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-cream/60 hover:text-gold-400 text-sm tracking-wide transition-colors duration-300"
            >
              {link}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <Link
          href="#booking"
          className="btn-gold px-6 py-2 text-dark-900 text-xs tracking-widest font-bold uppercase rounded-sm"
        >
          Book Now
        </Link>

      </div>
    </header>
  );
}