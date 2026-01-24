"use client";

import React from "react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-16 px-5 sm:px-10 md:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* ===== LOGO & DESCRIPTION ===== */}
        <div className="flex flex-col space-y-5">
          <div className="flex items-center space-x-3">
            <Image
              src="/loader.png" // replace with your logo
              alt="Logo"
              width={50}
              height={50}
              className="object-contain"
            />
            <span className="text-xl font-bold">HEOA</span>
          </div>
          <p className="text-gray-400 text-sm sm:text-base">
            Heavy Equipment Operators Association (HEOA) offers reliable
            second-hand construction machinery with quality assurance and expert
            support.
          </p>
        </div>

        {/* ===== QUICK LINKS ===== */}
        <div className="flex flex-col space-y-3">
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <a href="/" className="hover:text-amber-600 transition">Home</a>
          <a href="/about" className="hover:text-amber-600 transition">About Us</a>
          <a href="/services" className="hover:text-amber-600 transition">Services</a>
          <a href="/contact" className="hover:text-amber-600 transition">Contact</a>
        </div>

        {/* ===== CONTACT INFO ===== */}
        <div className="flex flex-col space-y-3">
          <h3 className="text-lg font-semibold mb-3">Contact</h3>
          <p className="text-gray-400 text-sm sm:text-base">Tel: +44 7436 385838</p>
          <p className="text-gray-400 text-sm sm:text-base">hotmail: AziangloIsaac@hotmail.com</p>
          <p className="text-gray-400 text-sm sm:text-base">
            Address: London , United Kingdom
          </p>
          <div className="flex space-x-4 mt-3">
            {/* social icons placeholders */}
            <a href="#" className="hover:text-amber-600 transition">FB</a>
            <a href="#" className="hover:text-amber-600 transition">TW</a>
            <a href="#" className="hover:text-amber-600 transition">LI</a>
          </div>
        </div>
      </div>

      {/* ===== BOTTOM COPYRIGHT ===== */}
      <div className="mt-10 border-t border-gray-700 pt-5 text-center text-gray-500 text-sm sm:text-base">
        &copy; {new Date().getFullYear()} HEOA. All rights reserved.
      </div>
    </footer>
  );
}
