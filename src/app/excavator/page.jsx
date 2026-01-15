"use client";
import React from "react";
import Image from "next/image";
import Slideshow from "@/components/Slideshow";
import RevealOnScroll from "@/components/RevealOnScroll";

export default function page() {
  return (
    <div>
      {/* SLIDESHOW */}
      <div>
        <Slideshow />
      </div>

      {/* TITLE */}
      <div className="mt-20 sm:mt-32 lg:mt-40 px-5 sm:px-10">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
          Quality Assurance in Every Machine
        </h1>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 px-5 sm:px-10 mt-10">
        {/* CARD 1 */}
        <div>
          <RevealOnScroll>
            <Image
              src="/images/image35.png"
              alt="photo"
              width={375}
              height={400}
              className="w-full h-[250px] sm:h-[300px] object-cover"
            />
            <h1 className="font-extrabold text-2xl sm:text-3xl mt-5 mb-5">
              CAT 312GC
            </h1>
            <div className="font-serif text-sm sm:text-base">
              <p>Engine Model</p>
              <p>Cat C2.4 Turbine</p>
              <p>net power - ISO 9249</p>
              <p>34.9 kW</p>
              <p>operating weight</p>
              <p>8113 kg</p>
            </div>
          </RevealOnScroll>
        </div>

        {/* CARD 2 */}
        <div>
          <RevealOnScroll>
            <Image
              src="/images/image36.png"
              alt="photo"
              width={445}
              height={400}
              className="w-full h-[250px] sm:h-[300px] object-cover"
            />
            <h1 className="font-extrabold text-2xl sm:text-3xl mt-5 mb-5">
              CAT 313GC
            </h1>
            <div className="font-serif text-sm sm:text-base">
              <p>Net power - ISO 9249</p>
              <p>70.6kW</p>
              <p>operating weight</p>
              <p>12400kg</p>
              <p>Maximum excavation depth</p>
              <p>5570 mm</p>
            </div>
          </RevealOnScroll>
        </div>

        {/* CARD 3 */}
        <div>
          <RevealOnScroll>
            <Image
              src="/images/image37.png"
              alt="photo"
              width={445}
              height={200}
              className="w-full h-[250px] sm:h-[300px] object-cover"
            />
            <h1 className="font-extrabold text-2xl sm:text-3xl mt-5 mb-5">
              CAT 320GC
            </h1>
            <div className="font-serif text-sm sm:text-base">
              <p>Net power - ISO 9249</p>
              <p>109.kW</p>
              <p>operating weight</p>
              <p>20600 kg</p>
              <p>Maximum excavation depth</p>
              <p>6630</p>
            </div>
          </RevealOnScroll>
        </div>

        {/* CARD 4 */}
        <div>
          <RevealOnScroll>
            <Image
              src="/images/image38.png"
              alt="photo"
              width={375}
              height={400}
              className="w-full h-[250px] sm:h-[300px] object-cover"
            />
            <h1 className="font-extrabold text-2xl sm:text-3xl mt-5 mb-5">
              CAT 320GX
            </h1>
            <div className="font-serif text-sm sm:text-base">
              <p>Net power - ISO 9249</p>
              <p>105.6kW</p>
              <p>operating weight</p>
              <p>19800 kg</p>
              <p>Maximum excavation depth</p>
              <p>6430</p>
            </div>
          </RevealOnScroll>
        </div>

        {/* CARD 5 */}
        <div>
          <RevealOnScroll>
            <Image
              src="/images/image39.png"
              alt="photo"
              width={445}
              height={400}
              className="w-full h-[250px] sm:h-[300px] object-cover"
            />
            <h1 className="font-extrabold text-2xl sm:text-3xl mt-5 mb-5">
              CAT 323
            </h1>
            <div className="font-serif text-sm sm:text-base">
              <p>Net power - ISO 9249</p>
              <p>150.1kW</p>
              <p>operating weight</p>
              <p>24500 kg</p>
              <p>Maximum excavation depth</p>
              <p>6730 mm</p>
            </div>
          </RevealOnScroll>
        </div>

        {/* CARD 6 */}
        <div>
          <RevealOnScroll>
            <Image
              src="/images/image40.png"
              alt="photo"
              width={445}
              height={200}
              className="w-full h-[250px] sm:h-[300px] object-cover"
            />
            <h1 className="font-extrabold text-2xl sm:text-3xl mt-5 mb-5">
              CAT 326GC
            </h1>
            <div className="font-serif text-sm sm:text-base">
              <p>Net power - ISO 9249</p>
              <p>138 kW</p>
              <p>operating weight</p>
              <p>26800 kg</p>
              <p>Maximum excavation depth</p>
              <p>6730</p>
            </div>
          </RevealOnScroll>
        </div>

        {/* CARD 7 */}
        <div>
          <RevealOnScroll>
            <Image
              src="/images/image41.png"
              alt="photo"
              width={375}
              height={400}
              className="w-full h-[250px] sm:h-[300px] object-cover"
            />
            <h1 className="font-extrabold text-2xl sm:text-3xl mt-5 mb-5">
              CAT 336D
            </h1>
            <div className="font-serif text-sm sm:text-base">
              <p>Net power - ISO 9249</p>
              <p>209kW</p>
              <p>operating weight</p>
              <p>38600 kg</p>
              <p>Maximum excavation depth</p>
              <p>7320</p>
            </div>
          </RevealOnScroll>
        </div>

        {/* CARD 8 */}
        <div>
          <RevealOnScroll>
            <Image
              src="/images/image42.png"
              alt="photo"
              width={445}
              height={400}
              className="w-full h-[250px] sm:h-[300px] object-cover"
            />
            <h1 className="font-extrabold text-2xl sm:text-3xl mt-5 mb-5">
              CAT 355FG
            </h1>
            <div className="font-serif text-sm sm:text-base">
              <p>Net power - ISO 9249</p>
              <p>194 kW</p>
              <p>operating weight</p>
              <p>37,800 kg</p>
              <p>Maximum excavation depth</p>
              <p>7,080</p>
            </div>
          </RevealOnScroll>
        </div>

        {/* CARD 9 */}
        <div>
          <RevealOnScroll>
            <Image
              src="/images/image43.png"
              alt="photo"
              width={445}
              height={200}
              className="w-full h-[250px] sm:h-[300px] object-cover"
            />
            <h1 className="font-extrabold text-2xl sm:text-3xl mt-5 mb-5">
              SANY SY205C
            </h1>
            <div className="font-serif text-sm sm:text-base">
              <p>Net power - ISO 9249</p>
              <p>103 kW</p>
              <p>operating weight</p>
              <p>20500 kg</p>
              <p>Maximum excavation depth</p>
              <p>6710</p>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </div>
  );
}
