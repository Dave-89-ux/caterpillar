"use client";
import React from "react";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function page() {
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    setShowText(true);
  }, []);

  return (
    <div>
      {/* ===== HERO ===== */}
      <div className="relative w-full h-80 sm:h-100 md:h-115">
        <Image src="/image.png" alt="Image" fill className="object-cover" />

        <div className="absolute inset-0 flex ml-5 sm:ml-10 mt-40 sm:mt-60">
          <h1
            className={`text-white text-3xl sm:text-5xl md:text-6xl font-bold transition-all duration-1000 ease-out ${
              showText ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Who We Are
          </h1>
        </div>
      </div>

      {/* ===== ABOUT TITLE ===== */}
      <nav className="relative flex items-center justify-center h-40 sm:h-52 md:h-64">
        <h1 className="font-bold text-3xl sm:text-5xl md:text-7xl">
          About us
        </h1>
      </nav>

      {/* ===== ABOUT CONTENT ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 py-16 sm:py-24 md:py-30">
        <div className="px-5">
          <h1 className="font-bold text-3xl sm:text-4xl md:text-5xl">
            Premier Second-hand Equipment Solutions
          </h1>
          <p className="py-5 text-justify text-sm sm:text-base">
            HEAVY EQUIPMENT OPERATORS ASSOCIATION (HEOA)., based in ........,
            ......, is a trusted leader in the second-hand construction
            machinery sector. With a rich history of facilitating robust
            industrial solutions, our company prides itself on offering
            high-quality pre-owned equipment that meets international standards.
            We are dedicated to ensuring customer satisfaction by providing
            reliable products and expert guidance to enhance operational
            efficiency for businesses across various segments. Our commitment to
            integrity and excellence positions us as your preferred partner in
            construction machinery solutions.
          </p>
        </div>

        <div className="relative w-full h-72 sm:h-90 md:h-100">
          <Image src="/img.png" alt="Image" fill className="px-5 object-cover" />
        </div>
      </div>

      {/* ===== MISSION ===== */}
      <nav className="bg-amber-700 flex flex-col items-center justify-center px-6 py-16 sm:p-24 md:p-30 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
          Our mission
        </h1>
        <p className="pt-6 sm:pt-10 md:pt-15 text-white text-sm sm:text-base">
          Your Product Safety, Payment Security, and Transaction Peace of Mind.
        </p>
      </nav>

      {/* ===== SECTION TITLE ===== */}
      <div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold pt-24 sm:pt-40 md:pt-50 pb-16 sm:pb-20 ml-5 sm:ml-9">
          Quality Assurance in Every Machine
        </h1>
      </div>

      {/* ===== VALUES GRID ===== */}
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 p-5 sm:p-10">
        <div>
          <Image src="/images/image25.png" alt="photo" width={450} height={400} />
          <h1 className="font-bold text-2xl sm:text-3xl md:text-4xl py-5">
            Sustainability
          </h1>
          <p className="text-justify font-sefif text-sm sm:text-base">
            At Heavy Equipment Operators Association., we are committed to
            promoting sustainable practices by extending the life cycle of
            construction machinery. By offering high-quality second-hand
            equipment, we help reduce waste and conserve resources, contributing
            to a healthier planet.
          </p>
        </div>

        <div>
          <Image src="/images/image22.png" alt="photo" width={450} height={400} />
          <h1 className="font-bold text-2xl sm:text-3xl md:text-4xl py-5">
            Quality Assurance
          </h1>
          <p className="text-justify font-serif text-sm sm:text-base">
            We strive to provide only the best in second-hand construction
            machinery. Each piece of equipment undergoes rigorous inspections
            and testing to ensure it meets our high standards, delivering
            reliable performance for your projects.
          </p>
        </div>

        <div>
          <Image src="/images/image6.png" alt="photo" width={450} height={400} />
          <h1 className="font-bold text-2xl sm:text-3xl md:text-4xl py-5">
            Customer Focus
          </h1>
          <p className="text-justify font-serif text-sm sm:text-base">
            Our customers are at the heart of everything we do. We are dedicated
            to understanding your needs and providing personalized solutions
            that support your business goals. Our team is always ready to offer
            expert advice and assistance.
          </p>
        </div>

        <div>
          <Image src="/images/image9.png" alt="photo" width={450} height={400} />
          <h1 className="font-bold text-2xl sm:text-3xl md:text-4xl py-5">
            Intergrity
          </h1>
          <p className="text-justify font-serif text-sm sm:text-base">
            Honesty and transparency are the foundations of our business. We
            believe in building trust with our clients through open
            communication and delivering on our promises. Our reputation is
            built on integrity, and we work hard to maintain it.
          </p>
        </div>

        <div>
          <Image src="/images/image5.png" alt="photo" width={450} height={400} />
          <h1 className="font-bold text-2xl sm:text-3xl md:text-4xl py-5">
            Innovation
          </h1>
          <p className="text-justify font-serif text-sm sm:text-base">
            We embrace innovation by constantly seeking new ways to improve our
            services and product offerings. By staying ahead of industry trends,
            we ensure that our clients benefit from the latest advancements in
            construction machinery technology.
          </p>
        </div>
      </div>
    </div>
  );
}
