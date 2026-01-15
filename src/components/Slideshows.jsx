"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const images = ["/images/image32.png", "/images/image31.png"];

export default function Slideshows() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[60vh] sm:h-[70vh] lg:h-[80vh]">
      {/* Slides */}
      {images.map((src, i) => (
        <Image
          key={i}
          src={src}
          alt={`Slide ${i}`}
          fill
          priority={i === 0}
          className={`absolute object-cover transition-opacity duration-1000 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Overlay Content */}
      <div className="absolute inset-0 bg-black/40" />

      <div className="absolute top-1/2 left-4 sm:left-10 -translate-y-1/2 max-w-xl text-white">
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold mb-6">
          Used Cranes
        </h1>

        <p className="text-sm sm:text-base lg:text-lg leading-relaxed">
          We have Truck Crane, Loader Crane, Crawler Crane, Rough Terrain Crane,
          All Terrain Crane, Telescopic Crawler Crane, Flat-top Tower Crane,
          Luffing Jib Tower Crane, Topless Hydraulic Luffing Jib Crane,
          Construction Hoist.
        </p>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
        {images.map((_, i) => (
          <span
            key={i}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              i === index ? "bg-white scale-125" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
