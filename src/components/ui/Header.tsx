'use client';

import Logo from "./Logo";
import Navbar from "./Navbar";
import Search from "./Search";

export default function Header() {
  return (
    <header className="absolute top-0 left-0 w-full z-50">
      <div className="relative max-w-7xl mx-auto px-6 py-4 flex flex-col items-center gap-4">
        <Logo />
        <div className="flex justify-between w-full items-center gap-4">
          <Navbar />
          <Search />
        </div>
      </div>
    </header>
  );
}