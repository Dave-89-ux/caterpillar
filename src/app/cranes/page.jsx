"use client";
import React from "react";
import Image from "next/image";
import Slideshows from "@/components/Slideshows";
import RevealOnScroll from "@/components/RevealOnScroll";

export default function page() {
  return (
    <div>
      {/* SLIDESHOW */}
      <div>
        <Slideshows />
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
              src="/images/image18.png"
              alt="photo"
              width={445}
              height={400}
              className="w-full h-[260px] sm:h-[300px] object-cover"
            />
            <h1 className="font-extrabold text-2xl sm:text-3xl mt-5 mb-5">
              ZAT2600E All Terrain Crane
            </h1>
            <div className="font-serif text-base sm:text-lg">
              <p>Max. main boom length : 84m</p>
              <p>Max. lifting moment : 10296t.m</p>
              <p>Max. lifting capacity : 260t</p>
            </div>
          </RevealOnScroll>
        </div>

        {/* CARD 2 */}
        <div>
          <RevealOnScroll>
            <Image
              src="/images/image19.png"
              alt="photo"
              width={445}
              height={400}
              className="w-full h-[260px] sm:h-[300px] object-cover"
            />
            <h1 className="font-extrabold text-2xl sm:text-3xl mt-5 mb-5">
              ZAT3000A All Terrain Crane
            </h1>
            <div className="font-serif text-base sm:text-lg">
              <p>Max. main boom length : 90m</p>
              <p>Max. lifting moment : 12000t.m</p>
              <p>Max. lifting capacity : 300t</p>
            </div>
          </RevealOnScroll>
        </div>

        {/* CARD 3 */}
        <div>
          <RevealOnScroll>
            <Image
              src="/images/image20.png"
              alt="photo"
              width={445}
              height={200}
              className="w-full h-[220px] sm:h-[280px] object-cover"
            />
            <h1 className="font-extrabold text-2xl sm:text-3xl mt-5 mb-5">
              SANY STC1000C7 All Terrain Crane
            </h1>
            <div className="font-serif text-base sm:text-lg">
              <p>Max. main boom length : 70.5m</p>
              <p>Max. lifting moment : 4542kN.m</p>
              <p>Max. lifting capacity : 100t</p>
            </div>
          </RevealOnScroll>
        </div>

        {/* CARD 4 */}
        <div>
          <RevealOnScroll>
            <Image
              src="/images/image21.png"
              alt="photo"
              width={445}
              height={400}
              className="w-full h-[260px] sm:h-[300px] object-cover object-bottom"
            />
            <h1 className="font-extrabold text-2xl sm:text-3xl mt-5 mb-5">
              ZCC9800W Crawler Crane
            </h1>
            <div className="font-serif text-base sm:text-lg">
              <p>Max. lifting capacity : 800t</p>
              <p>Max. lifting moment : 11000t.m</p>
              <p>Gradeability : 30%</p>
            </div>
          </RevealOnScroll>
        </div>

        {/* CARD 5 */}
        <div>
          <RevealOnScroll>
            <Image
              src="/images/image22.png"
              alt="photo"
              width={445}
              height={400}
              className="w-full h-[260px] sm:h-[300px] object-cover"
            />
            <h1 className="font-extrabold text-2xl sm:text-3xl mt-5 mb-5">
              SANY SAC1300C7 Truck Crane
            </h1>
            <div className="font-serif text-base sm:text-lg">
              <p>Max. main boom length : 75.5m</p>
              <p>Max. lifting moment : 5500kN.m</p>
              <p>Max. lifting capacity : 130t</p>
            </div>
          </RevealOnScroll>
        </div>

        {/* CARD 6 */}
        <div>
          <RevealOnScroll>
            <Image
              src="/images/image23.png"
              alt="photo"
              width={445}
              height={200}
              className="w-full h-[220px] sm:h-[280px] object-cover"
            />
            <h1 className="font-extrabold text-2xl sm:text-3xl mt-5 mb-5">
              SANY SAC2000E Truck Crane
            </h1>
            <div className="font-serif text-base sm:text-lg">
              <p>Max. main boom length : 80.5m</p>
              <p>Max. lifting moment : 8400kN.m</p>
              <p>Max. lifting capacity : 200t</p>
            </div>
          </RevealOnScroll>
        </div>

        {/* CARD 7 */}
        <div>
          <RevealOnScroll>
            <Image
              src="/images/image24.png"
              alt="photo"
              width={445}
              height={400}
              className="w-full h-[260px] sm:h-[300px] object-cover object-bottom"
            />
            <h1 className="font-extrabold text-2xl sm:text-3xl mt-5 mb-5">
              SANY SAC3000T Truck Crane
            </h1>
            <div className="font-serif text-base sm:text-lg">
              <p>Max. main boom length : 84m</p>
              <p>Max. lifting moment : 11000kN.m</p>
              <p>Max. lifting capacity : 300t</p>
            </div>
          </RevealOnScroll>
        </div>

        {/* CARD 8 */}
        <div>
          <RevealOnScroll>
            <Image
              src="/images/image25.png"
              alt="photo"
              width={445}
              height={400}
              className="w-full h-[260px] sm:h-[300px] object-cover"
            />
            <h1 className="font-extrabold text-2xl sm:text-3xl mt-5 mb-5">
              SANY SCC1350 Crawler Crane
            </h1>
            <div className="font-serif text-base sm:text-lg">
              <p>Max. main boom length : 61m</p>
              <p>Max. lifting moment : 973t.m</p>
              <p>Max. lifting capacity : 135t</p>
            </div>
          </RevealOnScroll>
        </div>

        {/* CARD 9 */}
        <div>
          <RevealOnScroll>
            <Image
              src="/images/image26.png"
              alt="photo"
              width={445}
              height={200}
              className="w-full h-[220px] sm:h-[280px] object-cover"
            />
            <h1 className="font-extrabold text-2xl sm:text-3xl mt-5 mb-5">
              SANY SCC2000A Crawler Crane
            </h1>
            <div className="font-serif text-base sm:text-lg">
              <p>Max. main boom length : 84m</p>
              <p>Max. lifting moment : 1400t.m</p>
              <p>Max. lifting capacity : 200t</p>
            </div>
          </RevealOnScroll>
        </div>

        {/* CARD 10 */}
        <div>
          <RevealOnScroll>
            <Image
              src="/images/image27.png"
              alt="photo"
              width={445}
              height={400}
              className="w-full h-[260px] sm:h-[300px] object-cover object-bottom"
            />
            <h1 className="font-extrabold text-2xl sm:text-3xl mt-5 mb-5">
              ZCT3500V853 Telescopic Crawler Crane
            </h1>
            <div className="font-serif text-base sm:text-lg">
              <p>Max. main boom length : 82.1m</p>
              <p>Max. lifting moment : 1060t.m</p>
              <p>Max. lifting capacity : 350t</p>
            </div>
          </RevealOnScroll>
        </div>

        {/* CARD 11 */}
        <div>
          <RevealOnScroll>
            <Image
              src="/images/image28.png"
              alt="photo"
              width={445}
              height={400}
              className="w-full h-[260px] sm:h-[300px] object-cover object-bottom"
            />
            <h1 className="font-extrabold text-2xl sm:text-3xl mt-5 mb-5">
              ZCT1200V633 Telescopic Crawler Crane
            </h1>
            <div className="font-serif text-base sm:text-lg">
              <p>Max. main boom length : 65.7m</p>
              <p>Max. lifting moment : 450t.m</p>
              <p>Max. lifting capacity : 120t</p>
            </div>
          </RevealOnScroll>
        </div>

        {/* CARD 12 */}
        <div>
          <RevealOnScroll>
            <Image
              src="/images/image29.png"
              alt="photo"
              width={445}
              height={400}
              className="w-full h-[260px] sm:h-[300px] object-cover"
            />
            <h1 className="font-extrabold text-2xl sm:text-3xl mt-5 mb-5">
              SANY STC500C5-8
            </h1>
            <div className="font-serif text-base sm:text-lg">
              <p>Max. main boom length : 42m</p>
              <p>Max. lifting moment : 1905kN·m</p>
              <p>Max. lifting capacity : 50t</p>
            </div>
          </RevealOnScroll>
        </div>

        {/* CARD 13 */}
        <div>
          <RevealOnScroll>
            <Image
              src="/images/image30.png"
              alt="photo"
              width={445}
              height={400}
              className="w-full h-[260px] sm:h-[300px] object-cover object-bottom"
            />
            <h1 className="font-extrabold text-2xl sm:text-3xl mt-5 mb-5">
              SANY STC1000C5-8
            </h1>
            <div className="font-serif text-base sm:text-lg">
              <p>Max. main boom length : 50m</p>
              <p>Max. lifting moment : 3557kN·m</p>
              <p>Max. lifting capacity : 30t</p>
            </div>
          </RevealOnScroll>
        </div>

      </div>
    </div>
  );
}
