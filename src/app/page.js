"use client";

import React from "react";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function page() {
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    setShowText(true);
  }, []);

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <div className="relative w-full h-180 sm:h-160 md:h-180">
        <Image
          src="/images/image33.png"
          alt="Image"
          fill
          className="object-cover"
        />

        <div className="absolute inset-0 flex ml-5 sm:ml-10 mt-40 sm:mt-60 flex-col">
          <h1
            className={`text-white text-3xl sm:text-5xl md:text-7xl font-bold transition-all duration-1000 ease-out w-full sm:w-180 ${
              showText
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8 "
            }`}
          >
            Reliable Equipment from Trusted Sources
          </h1>

          <p
            className={`text-white text-base sm:text-xl md:text-2xl px-2 w-full sm:w-200 mt-5 transition-all duration-1000 ease-out ${
              showText ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Discover high-quality, second-hand construction machinery with
            assured reliability from Changsha&apos;s trusted experts at Heavy
            Equipment Operators Association (HEOA)
          </p>
        </div>
      </div>

      {/* ===== BLACK SECTION ===== */}
      <div className="bg-black">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 pt-20 sm:pt-30">
          <div className="pl-5 sm:pl-10">
            <h1 className="font-bold text-3xl sm:text-4xl md:text-5xl text-white pr-5">
              Unlock Value with Pre-Owned Equipment
            </h1>

            <p className="text-white mt-6 sm:mt-10 text-justify text-sm sm:text-base">
              Heavy Equipment Operators Association (HEOA) offers a cost-effective
              solution for your construction needs with high-quality,
              second-hand machinery. Maximize your budget without compromising
              on performance. Our reliable equipment ensures you stay ahead in
              your projects while benefiting from significant savings.
            </p>
          </div>

          <div>
            <Image
              src="/images/image34.png"
              alt="photo"
              width={200}
              height={200}
              className="w-full h-full px-5"
            />
          </div>
        </div>
      </div>

      {/* ===== TITLE ===== */}
      <nav>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold pt-16 sm:pt-20 pl-5 sm:pl-10">
          Explore Our Reliable Equipment Range
        </h1>
      </nav>

      {/* ===== FEATURES GRID ===== */}
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 p-5 sm:p-10 mt-10">
        <div>
          <Image
            src="/images/image13.png"
            alt="photo"
            width={450}
            height={400}
            className="h-80 sm:h-100 md:h-120"
          />
          <h1 className="font-bold text-2xl sm:text-3xl md:text-4xl py-5">
            Comprehensive Equipment Listings
          </h1>
          <p className="text-justify font-serif text-sm sm:text-base">
            Explore a wide range of reliable second-hand construction machinery
            tailored to meet your project needs.
          </p>
        </div>

        <div>
          <Image
            src="/images/image16.png"
            alt="photo"
            width={450}
            height={400}
            className="h-80 sm:h-100 md:h-120"
          />
          <h1 className="font-bold text-2xl sm:text-3xl md:text-4xl py-5">
            Expert Machinery Inspection
          </h1>
          <p className="text-justify font-serif text-sm sm:text-base">
            Benefit from our thorough inspections ensuring every piece of
            equipment is safe and operational
          </p>
        </div>

        <div>
          <Image
            src="/images/image26.png"
            alt="photo"
            width={450}
            height={400}
            className="h-80 sm:h-100 md:h-120"
          />
          <h1 className="font-bold text-2xl sm:text-3xl md:text-4xl py-5">
            Efficient Logistics Solutions
          </h1>
          <p className="text-justify font-serif text-sm sm:text-base">
            We provide seamless logistics management to ensure timely delivery
            of machinery to your site.
          </p>
        </div>
      </div>
    </>
  );
}
