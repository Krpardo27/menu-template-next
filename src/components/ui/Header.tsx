'use client';

import Logo from "./Logo";
import Navbar from "./Navbar";
import Search from "./Search";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/35 backdrop-blur-md">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-3 md:py-4 flex flex-col items-center gap-3 md:gap-4">
        <Logo />
        <div className="flex md:flex-row justify-between w-full items-stretch md:items-center gap-3 md:gap-4">
          <Navbar />
          <Search />
        </div>
      </div>
    </header>
  );
}