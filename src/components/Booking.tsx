"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { MessageCircle, Calendar, User, Phone, Scissors } from "lucide-react";

const services = [
  "Hair Cutting & Styling",
  "Hair Coloring",
  "Bridal Grooming",
  "Keratin / Smoothening",
  "Facial & Skincare",
  "Beard & Men's Grooming",
  "Hair Spa & Treatment",
  "Other",
];

export default function Booking() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleWhatsApp = () => {
    const msg = `🌟 *New Appointment Request - Rudra Salon*

👤 *Name:* ${form.name}
📞 *Phone:* ${form.phone}
✂️ *Service:* ${form.service}
📅 *Date:* ${form.date}
⏰ *Time:* ${form.time}
💬 *Message:* ${form.message || "No additional message"}

_Sent via Rudra Salon Website_`;

    const whatsappNumber = "917018796714";
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  };

  const isValid = form.name && form.phone && form.service && form.date;

  return (
    <section id="booking" className="relative py-28 px-4 overflow-hidden">
      <div className="absolute inset-0" style={{
        background: "radial-gradient(ellipse at 50% 50%, rgba(212,168,67,0.05) 0%, transparent 70%)"
      }} />

      <div ref={ref} className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="font-accent text-xs text-gold-400 tracking-[0.4em] uppercase mb-4"
          >
            ✦ Reserve Your Seat ✦
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-display text-5xl md:text-6xl text-cream font-bold mb-4"
          >
            Book an <span className="gold-shimmer italic">Appointment</span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="divider mb-4"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="font-body text-cream/50 mt-4 flex items-center justify-center gap-2"
          >
            <MessageCircle size={16} className="text-green-400" />
            Details will be sent directly to WhatsApp
          </motion.p>
        </div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="bg-dark-800 border border-gold-500/15 p-8 md:p-12 rounded-sm relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-24 h-24 border-t border-r border-gold-500/20" />
          <div className="absolute bottom-0 left-0 w-24 h-24 border-b border-l border-gold-500/20" />

          <div className="grid md:grid-cols-2 gap-6 relative z-10">
            {/* Name */}
            <div className="group">
              <label className="font-accent text-xs text-gold-400/70 tracking-widest uppercase block mb-2">
                Your Name *
              </label>
              <div className="relative">
                <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gold-500/40" />
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  className="w-full bg-dark-700 border border-gold-500/10 focus:border-gold-400/50 text-cream font-body pl-9 pr-4 py-3 rounded-sm outline-none transition-colors duration-300 placeholder:text-cream/20 text-sm"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="font-accent text-xs text-gold-400/70 tracking-widest uppercase block mb-2">
                Phone Number *
              </label>
              <div className="relative">
                <Phone size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gold-500/40" />
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full bg-dark-700 border border-gold-500/10 focus:border-gold-400/50 text-cream font-body pl-9 pr-4 py-3 rounded-sm outline-none transition-colors duration-300 placeholder:text-cream/20 text-sm"
                />
              </div>
            </div>

            {/* Service */}
            <div>
              <label className="font-accent text-xs text-gold-400/70 tracking-widest uppercase block mb-2">
                Service *
              </label>
              <div className="relative">
                <Scissors size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gold-500/40" />
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  className="w-full bg-dark-700 border border-gold-500/10 focus:border-gold-400/50 text-cream font-body pl-9 pr-4 py-3 rounded-sm outline-none transition-colors duration-300 text-sm appearance-none"
                >
                  <option value="" className="bg-dark-800">Select a service</option>
                  {services.map((s) => (
                    <option key={s} value={s} className="bg-dark-800">{s}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Date */}
            <div>
              <label className="font-accent text-xs text-gold-400/70 tracking-widest uppercase block mb-2">
                Date *
              </label>
              <div className="relative">
                <Calendar size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gold-500/40" />
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  className="w-full bg-dark-700 border border-gold-500/10 focus:border-gold-400/50 text-cream font-body pl-9 pr-4 py-3 rounded-sm outline-none transition-colors duration-300 text-sm [color-scheme:dark]"
                />
              </div>
            </div>

            {/* Time */}
            <div>
              <label className="font-accent text-xs text-gold-400/70 tracking-widest uppercase block mb-2">
                Preferred Time
              </label>
              <input
                type="time"
                name="time"
                value={form.time}
                onChange={handleChange}
                className="w-full bg-dark-700 border border-gold-500/10 focus:border-gold-400/50 text-cream font-body px-4 py-3 rounded-sm outline-none transition-colors duration-300 text-sm [color-scheme:dark]"
              />
            </div>

            {/* Message */}
            <div>
              <label className="font-accent text-xs text-gold-400/70 tracking-widest uppercase block mb-2">
                Special Requests
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={1}
                placeholder="Any special requests..."
                className="w-full bg-dark-700 border border-gold-500/10 focus:border-gold-400/50 text-cream font-body px-4 py-3 rounded-sm outline-none transition-colors duration-300 placeholder:text-cream/20 text-sm resize-none"
              />
            </div>
          </div>

          {/* Submit */}
          <div className="mt-8 relative z-10">
            <button
              onClick={handleWhatsApp}
              disabled={!isValid}
              className={`w-full flex items-center justify-center gap-3 py-4 font-accent text-sm tracking-[0.2em] uppercase font-bold rounded-sm transition-all duration-300 ${
                isValid
                  ? "btn-gold text-dark-900 shadow-[0_0_30px_rgba(212,168,67,0.3)] hover:shadow-[0_0_50px_rgba(212,168,67,0.5)]"
                  : "bg-dark-700 text-cream/30 cursor-not-allowed border border-gold-500/10"
              }`}
            >
              <MessageCircle size={18} />
              <span className="relative z-10">Send via WhatsApp</span>
            </button>
            <p className="text-center font-body text-cream/30 text-xs mt-3">
              * Required fields. Your booking request will open in WhatsApp.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}