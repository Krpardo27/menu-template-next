"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="
        w-full
        text-white
        font-[family-name:--font-geist-sans] 
        text-[16px] 
        leading-[24px]
      "
    >
      <div className="px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* LINKS */}
        <ul className="hidden md:flex items-center gap-8">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/menu">Menu</Link>
          </li>
          <li>
            <Link href="/about">About</Link>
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
            <button className="flex items-center gap-1">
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
                  min-w-[160px]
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
    </nav>
  );
}
