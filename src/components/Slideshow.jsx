"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const images = ["/images/image2.png", "/images/image1.png"];

export default function Slideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
    <div className="relative w-full h-120">
      {images.map((src, i) => (
        <Image
          key={i}
          src={src}
          alt={`Slide ${i}`}
          fill
          className={`absolute object-cover transition-opacity duration-1000 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
    <div className="flex gap-2 mt-4 ml-10 absolute top-120">
        {images.map((_, i) => (
            <span
            key={i} 
            className={`w-2 h-2 rounded full transition-all duration-300 ${ i === index ? "bg-black scale-125" : "bg-gray-400"}`}
        />
        ))}
    </div>
    <div className="absolute top-100 left-5  text-white text-6xl font-bold p-3 rounded">
        <p>Used Excavators</p>
    </div>
    </div>
  );
}
