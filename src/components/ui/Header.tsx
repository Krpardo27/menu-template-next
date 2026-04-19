'use client';

import Logo from "./Logo";
import Navbar from "./Navbar";
import Search from "./Search";

export default function Header() {
  return (
    <header className="relative z-30 max-w-7xl mx-auto px-6 flex flex-col items-center justify-between w-full py-4">
      <Logo />
      <div className="flex justify-between w-full items-center gap-4">
        <Navbar />
        <Search />
      </div>
    </header>
  )
}
