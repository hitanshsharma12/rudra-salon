import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Cinzel } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600"],
});

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-accent",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Rudra Salon — Premium Hair & Beauty, Rohru",
  description:
    "Experience luxury grooming at Rudra Salon. Expert stylists, premium products, and a transformative beauty experience in Rohru, Himachal Pradesh.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${cormorant.variable} ${cinzel.variable} bg-dark-900 text-cream overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}