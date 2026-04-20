"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FaFacebook,
  FaInstagram,
  FaPinterest,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

export default function Footer() {
  return (
    <>
      <footer className="max-w-7xl w-full mx-auto px-4 py-16 text-whit">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* ABOUT */}
          <div className="flex flex-col gap-6">
            <h3 className="text-lg font-semibold tracking-wide">About Us</h3>

            <p className="text-sm leading-relaxed opacity-70 max-w-sm">
              Corporate clients and leisure travelers rely on us for dependable,
              safe, and professional service across major cities worldwide.
            </p>

            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center bg-primary/90 p-3 rounded-xl shadow-lg shadow-primary/20">
                <Image
                  src="/images/footer/ClockClockwise.svg"
                  alt="Horario"
                  width={24}
                  height={24}
                />
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-sm font-medium">
                  Horarios de Apertura
                </span>
                <span className="text-xs opacity-70">
                  Lunes - Sábado · 08:00 – 21:00
                </span>
                <span className="text-xs opacity-60">Domingo · Cerrado</span>
              </div>
            </div>
          </div>

          {/* LINKS */}
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>

            <ul className="flex flex-col gap-3 text-sm opacity-80">
              <li>
                <Link href="/" className="hover:text-primary transition">
                  About
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-primary transition">
                  Menu
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-primary transition">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* COMPANY */}
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-semibold">Company</h3>

            <ul className="flex flex-col gap-3 text-sm opacity-80">
              <li>
                <Link href="#" className="hover:text-primary transition">
                  Partners
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition">
                  Terms
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition">
                  Privacy
                </Link>
              </li>
            </ul>
          </div>

          {/* NEWSLETTER / CONTACT */}
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-semibold">Stay Updated</h3>

            <p className="text-sm opacity-70">
              Subscribe to get the latest offers and updates.
            </p>

            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-3 py-2 text-sm rounded-l-md bg-white/10 border border-white/10 focus:outline-none"
              />
              <button className="bg-primary px-4 py-2 text-sm rounded-r-md hover:bg-primary-dark transition">
                Send
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* BOTTOM */}
      <div className="border-t border-white/10 py-6">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/70">
          <div>© 2026 — All Rights Reserved</div>

          {/* SOCIAL */}
          <div className="flex gap-3">
            {[FaFacebook, FaTwitter, FaInstagram, FaPinterest, FaYoutube].map(
              (Icon, i) => (
                <div
                  key={i}
                  className="
                    flex items-center justify-center
                    w-9 h-9 rounded-full
                    bg-white/10
                    hover:bg-primary transition
                    cursor-pointer
                  "
                >
                  <Icon className="text-white text-sm" />
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </>
  );
}
