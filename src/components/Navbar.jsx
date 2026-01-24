"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-black text-white w-full flex items-center px-4 py-6 md:px-8 lg:px-16 gap-4 md:gap-10 sticky top-0 z-50">
      
      {/* Logo + Hamburger */}
      <div className="flex justify-between items-center w-full md:w-auto">
        {/* Logo truncates on mobile */}
        <Link
          href="/"
          className="text-xl md:text-2xl lg:text-3xl font-serif font-bold truncate max-w-[180px] md:max-w-[300px] lg:max-w-full"
        >
          Heavy Equipment Operators Association (HEOA)
        </Link>

        {/* Hamburger (mobile only) */}
        <button
          onClick={() => setOpen(true)}
          className="text-3xl md:hidden"
        >
          ☰
        </button>
      </div>

      {/* Desktop + Tablet Menu */}
      <ul className="hidden md:flex gap-6 lg:gap-10">
        <li><Link href="/about">About us</Link></li>
        <li><Link href="/cranes">Cranes</Link></li>
        <li><Link href="/excavator">Excavator</Link></li>
        <li><Link href="/services">Services</Link></li>
        <li><Link href="/contact">Contact</Link></li>
      </ul>

      {/* Mobile Overlay */}
      {open && (
        <div className="fixed inset-0 bg-black/95 z-50 flex flex-col items-center justify-center md:hidden">
          {/* Close button */}
          <button
            onClick={() => setOpen(false)}
            className="absolute top-5 right-6 text-4xl text-white"
          >
            ✕
          </button>

          {/* Mobile menu items */}
          <ul className="flex flex-col items-center gap-8 text-2xl font-medium">
            <li onClick={() => setOpen(false)}><Link href="/">Home</Link></li>
            <li onClick={() => setOpen(false)}><Link href="/about">About us</Link></li>
            <li onClick={() => setOpen(false)}><Link href="/cranes">Cranes</Link></li>
            <li onClick={() => setOpen(false)}><Link href="/excavator">Excavator</Link></li>
            <li onClick={() => setOpen(false)}><Link href="/services">Services</Link></li>
            <li onClick={() => setOpen(false)}><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
      )}
    </nav>
  );
}
