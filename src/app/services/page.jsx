"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

export default function page() {
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    setShowText(true);
  }, []);

  return (
    <div>
      {/* HERO SECTION */}
      <div className="relative w-full h-[60vh] sm:h-[70vh] lg:h-[90vh]">
        <Image
          src="/images/image11.png"
          alt="Image"
          fill
          className="object-cover brightness-150 contrast-60"
        />

        <div className="absolute inset-0 flex flex-col justify-center px-5 sm:px-10 lg:px-16">
          <h1
            className={`text-white text-4xl sm:text-6xl lg:text-8xl font-bold transition-all duration-1000 ease-out ${
              showText ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Services
          </h1>

          <p
            className={`text-white text-base sm:text-xl lg:text-2xl max-w-2xl mt-5 transition-all duration-1000 ease-out ${
              showText ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Product security, payment security and transaction process security
            have always been the top concerns of Win Ever.
          </p>
        </div>
      </div>

      {/* SERVICES GRID */}
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 p-5 sm:p-10">
        <div>
          <Image
            src="/images/image15.png"
            alt="photo"
            width={450}
            height={500}
            className="w-full h-[250px] sm:h-[300px] object-cover"
          />
          <h1 className="font-bold text-2xl sm:text-3xl lg:text-4xl py-5">
            Product security
          </h1>
          <p className="text-justify font-serif text-sm sm:text-base">
            We offer visual testing machines, allowing you to "see for
            yourself". Moreover, we have a "core component insurance" - free
            replacement for natural damage within one year, completely
            eliminating your worries about cross-border procurement.
          </p>
        </div>

        <div>
          <Image
            src="/images/image14.png"
            alt="photo"
            width={450}
            height={400}
            className="w-full h-[250px] sm:h-[300px] object-cover"
          />
          <h1 className="font-bold text-2xl sm:text-3xl lg:text-4xl py-5">
            Payment security
          </h1>
          <p className="text-justify font-serif text-sm sm:text-base">
            We adopt a phased payment approach. You need to pay a 30% deposit
            first. The balance will be paid after the machine is remotely
            inspected or inspected on-site for accuracy.
          </p>
        </div>

        <div>
          <Image
            src="/images/image16.png"
            alt="photo"
            width={450}
            height={400}
            className="w-full h-[250px] sm:h-[300px] object-cover"
          />
          <h1 className="font-bold text-2xl sm:text-3xl lg:text-4xl py-5">
            Transaction process security
          </h1>
          <p className="text-justify font-serif text-sm sm:text-base">
            We provide standardized contracts and full-process node
            visualization, allowing you to track inspections, shipping, and
            customs clearance in real time.
          </p>
        </div>
      </div>

      {/* DARK SECTION */}
      <div className="bg-black mt-20 py-20">
        <Image
          src="/images/image17.png"
          alt="photo"
          width={1200}
          height={400}
          className="w-full h-[200px] sm:h-[300px] object-cover"
        />

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 p-5 sm:p-10 mt-10">
          <div>
            <Image
              src="/images/image13.png"
              alt="photo"
              width={450}
              height={400}
              className="w-full h-[250px] sm:h-[300px] object-cover"
            />
            <h1 className="font-bold text-2xl sm:text-3xl lg:text-4xl py-5 text-white">
              Platform Development for Sale
            </h1>
            <p className="text-justify font-serif text-sm sm:text-base text-white">
              We developed and launched an online platform to streamline the
              buying and selling of second-hand construction machinery with
              secure payment integration.
            </p>
          </div>

          <div>
            <Image
              src="/images/image16.png"
              alt="photo"
              width={450}
              height={400}
              className="w-full h-[250px] sm:h-[300px] object-cover"
            />
            <h1 className="font-bold text-2xl sm:text-3xl lg:text-4xl py-5 text-white">
              Targeted Digital Marketing Campaign
            </h1>
            <p className="text-justify font-serif text-sm sm:text-base text-white">
              A digital marketing strategy leveraging SEO, social media, and
              email campaigns significantly increased website traffic and
              conversions.
            </p>
          </div>

          <div>
            <Image
              src="/images/image14.png"
              alt="photo"
              width={450}
              height={400}
              className="w-full h-[250px] sm:h-[300px] object-cover"
            />
            <h1 className="font-bold text-2xl sm:text-3xl lg:text-4xl py-5 text-white">
              Local Networking and Partnership Events
            </h1>
            <p className="text-justify font-serif text-sm sm:text-base text-white">
              Organized networking events that enabled hands-on machinery
              demonstrations, strengthening partnerships and expanding sales
              opportunities.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
