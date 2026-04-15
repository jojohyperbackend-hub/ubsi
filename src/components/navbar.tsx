"use client";

import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Tentang", href: "#tentang" },
  { label: "Fakultas", href: "#fakultas" },
  { label: "Kampus", href: "#kampus" },
  { label: "Berita", href: "#berita" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 50);
  });

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#06080F]/80 backdrop-blur-xl border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/">
          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-lg bg-[#0033A0] flex items-center justify-center">
              <span className="text-white text-xs font-bold tracking-tight">U</span>
            </div>
            <span className="font-semibold text-white text-sm tracking-wide">
              UBSI
            </span>
          </motion.div>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.li
              key={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.4, duration: 0.5 }}
            >
              <Link
                href={link.href}
                className="relative text-sm text-white/60 hover:text-white transition-colors duration-300 group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#FFB800] group-hover:w-full transition-all duration-300" />
              </Link>
            </motion.li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <Link
              href="#daftar"
              className="px-5 py-2 text-sm font-medium text-white rounded-lg bg-[#0033A0] hover:bg-[#0044CC] transition-colors duration-300"
            >
              Daftar Sekarang
            </Link>
          </motion.div>
        </div>

        {/* Hamburger Mobile */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-1.5 p-2"
        >
          <motion.span
            animate={open ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
            className="w-5 h-px bg-white block origin-center transition-all"
          />
          <motion.span
            animate={open ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
            className="w-5 h-px bg-white block"
          />
          <motion.span
            animate={open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
            className="w-5 h-px bg-white block origin-center transition-all"
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={open ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="md:hidden overflow-hidden bg-[#06080F]/95 backdrop-blur-xl border-t border-white/5"
      >
        <ul className="flex flex-col px-6 py-4 gap-4">
          {navLinks.map((link, i) => (
            <motion.li
              key={link.href}
              initial={{ x: -20, opacity: 0 }}
              animate={open ? { x: 0, opacity: 1 } : { x: -20, opacity: 0 }}
              transition={{ delay: 0.05 * i }}
            >
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm text-white/70 hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            </motion.li>
          ))}
          <li>
            <Link
              href="#daftar"
              onClick={() => setOpen(false)}
              className="inline-block mt-2 px-5 py-2 text-sm font-medium text-white rounded-lg bg-[#0033A0]"
            >
              Daftar Sekarang
            </Link>
          </li>
        </ul>
      </motion.div>
    </motion.nav>
  );
}