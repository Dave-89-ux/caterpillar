"use client"
import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className='bg-black text-white w-full flex p-15 gap-20 sticky top-0 z-50'>
      {/* Logo */}
      <div className='text-3xl font-serif font-bold'>
        <Link href="/">Heavy Equipment Operators Association (HEOA)</Link>
      </div>

      {/* Desktop Links */}
      <ul className='hidden md:flex gap-10'>
        <li><Link href="/about">About us</Link></li>
        <li><Link href="/cranes">Cranes</Link></li>
        <li><Link href="/excavator">Excavator</Link></li>
        <li><Link href="/services">Services</Link></li>
        <li><Link href="/contact">Contact</Link></li>
      </ul>

      {/* Hamburger button */}
      <button onClick={() => setOpen(!open)} className='md:hidden flex flex-col gap-1.5'>
        <span className="w-6 h-0.5 bg-white"></span>
        <span className="w-6 h-0.5 bg-white"></span>
        <span className="w-6 h-0.5 bg-white"></span>
      </button>

      {/* Mobile Menu */}
      {open && (
        <div className={`fixed top-0 left-0 w-full bg-black shadow-lg overflow-hidden transition-all duration-500 ease-in-out z-40`}>
          <ul className="md:hidden flex flex-col items-center justify-center h-64 gap-6 pt-16">
            <li className='text-lg font-medium' onClick={() => setOpen(false)}>
              <Link href="/">Home</Link>
            </li>
            <li className='text-lg font-medium' onClick={() => setOpen(false)}>
              <Link href="/about">About us</Link>
            </li>
            <li className='text-lg font-medium' onClick={() => setOpen(false)}>
              <Link href="/cranes">Cranes</Link>
            </li>
            <li className='text-lg font-medium' onClick={() => setOpen(false)}>
              <Link href="/excavator">Excavator</Link>
            </li>
            <li className='text-lg font-medium' onClick={() => setOpen(false)}>
              <Link href="/services">Services</Link>
            </li>
            <li className='text-lg font-medium' onClick={() => setOpen(false)}>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
