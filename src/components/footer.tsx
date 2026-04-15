"use client";

import { motion } from "motion/react";
import Link from "next/link";

const links = {
  Akademik: [
    { label: "Program Studi", href: "#" },
    { label: "Fakultas", href: "#" },
    { label: "Kalender Akademik", href: "#" },
    { label: "E-Learning", href: "#" },
  ],
  Informasi: [
    { label: "Tentang UBSI", href: "#" },
    { label: "Berita & Acara", href: "#" },
    { label: "Penelitian", href: "#" },
    { label: "Karir Alumni", href: "#" },
  ],
  Layanan: [
    { label: "Pendaftaran", href: "#" },
    { label: "Beasiswa", href: "#" },
    { label: "Lokasi Kampus", href: "#" },
    { label: "Kontak", href: "#" },
  ],
};

const socials = [
  { label: "IG", href: "https://instagram.com/ubsi_official" },
  { label: "YT", href: "https://youtube.com" },
  { label: "TW", href: "https://twitter.com" },
  { label: "LI", href: "https://linkedin.com" },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#06080F] border-t border-white/5 overflow-hidden">

      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-[#0033A0]/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">

        {/* Top */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-16">

          {/* Brand */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#0033A0] flex items-center justify-center">
                <span className="text-white text-xs font-bold">U</span>
              </div>
              <span className="text-white font-semibold text-sm tracking-wide">UBSI</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              Universitas Bina Sarana Informatika — mencetak talenta digital Indonesia sejak 1998.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-3 mt-2">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, backgroundColor: "#0033A0" }}
                  whileTap={{ scale: 0.95 }}
                  className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-white/50 hover:text-white text-xs font-bold transition-colors duration-200"
                >
                  {s.label}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group} className="flex flex-col gap-4">
              <span className="text-white/30 text-xs uppercase tracking-widest font-medium">
                {group}
              </span>
              <ul className="flex flex-col gap-3">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm text-white/50 hover:text-white transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-white/5 mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs">
            © {new Date().getFullYear()} Universitas Bina Sarana Informatika. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-white/20 hover:text-white/50 text-xs transition-colors">
              Kebijakan Privasi
            </Link>
            <Link href="#" className="text-white/20 hover:text-white/50 text-xs transition-colors">
              Syarat & Ketentuan
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}