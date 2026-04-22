"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { FiMenu, FiX } from "react-icons/fi";
import { useState } from "react";

const mobileLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/team", label: "Team" },
  { href: "/faq", label: "FAQ" },
  { href: "/shop", label: "Shop" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav
      className="
        w-full
        text-white
        font-[--font-geist-sans]
        text-[16px] 
        leading-6
      "
    >
      <div className="px-2 sm:px-4 lg:px-8 flex items-center justify-between min-h-14 md:min-h-16">
        <button
          type="button"
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 transition"
          onClick={() => setMobileOpen((current) => !current)}
          aria-expanded={mobileOpen}
          aria-label="Abrir menú de navegación"
        >
          {mobileOpen ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>

        {/* LINKS */}
        <ul className="hidden md:flex items-center gap-8">
          <li>
            <Link href="/">Home</Link>
          </li>
          {/* <li>
            <Link href="/menu">Menu</Link>
          </li> */}
          <li>
            <Link href="/about">No</Link>
          </li>
          <li>
            <Link href="/blog">Blog</Link>
          </li>

          {/* DROPDOWN */}
          <li
            className="relative"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
          >
            <button type="button" className="flex items-center gap-1">
              About
              <span className="text-xs">▾</span>
            </button>

            {open && (
              <div
                className="
                  absolute top-full left-0 mt-2
                  bg-black/90 backdrop-blur-md
                  rounded-lg
                  shadow-lg
                  min-w-40
                  py-2
                "
              >
                <Link
                  href="/about"
                  className="block px-4 py-2 hover:bg-white/10"
                >
                  About
                </Link>
                <Link
                  href="/team"
                  className="block px-4 py-2 hover:bg-white/10"
                >
                  Team
                </Link>
                <Link href="/faq" className="block px-4 py-2 hover:bg-white/10">
                  FAQ
                </Link>
              </div>
            )}
          </li>

          <li>
            <Link href="/shop">Shop</Link>
          </li>
          <li>
            <Link href="/contact">Contact</Link>
          </li>
        </ul>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="md:hidden px-2 sm:px-4 lg:px-8 pt-2 pb-4"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            <motion.div
              className="rounded-2xl border border-white/10 bg-black/85 backdrop-blur-md p-4 shadow-2xl shadow-black/30"
              initial={{ scale: 0.98 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <ul className="flex flex-col gap-3">
                {mobileLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-lg px-3 py-2 hover:bg-white/10 transition"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
