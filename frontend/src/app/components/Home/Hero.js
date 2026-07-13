import React from "react";
import COLORS from "@/consts/COLORS";
import { Cormorant_Garamond, Playfair_Display } from "next/font/google";
import Image from "next/image";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600"],
  style: ["normal", "italic"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: "600",
  style: "normal",
});

const Hero = () => {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        backgroundColor: "#FFFFFF",
        backgroundImage: `
          linear-gradient(rgba(17,17,17,0.035) 1px, transparent 1px),
          linear-gradient(to right, rgba(17,17,17,0.035) 1px, transparent 1px)
        `,
        backgroundSize: "64px 64px",
      }}
    >
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center gap-14 px-6 py-16 md:flex-row md:px-10 lg:px-16">
        <div className="flex-1 text-center md:text-left">
          <p
            className="mb-6 text-[12px] uppercase tracking-[0.35em]"
            style={{ color: COLORS.textSecondary }}
          >
            Bajaj Chetak Electric
          </p>

          <h1
            className={`${cormorant.className}
  text-[52px]
  leading-[0.98]
  tracking-tight
  text-[#111111]
  sm:text-[72px]
  md:text-[76px]
  lg:text-[90px]
  xl:text-[100px]`}
          >
            Electric
            <br />
            mobility,
            <br className="hidden md:block" />
            <span className="md:hidden">crafted</span>
            <span className="hidden md:inline">crafted for</span>
            <br />
            <em className={`${playfair.className} italic text-gray-800`}>
              everyday
              <br />
              India.
            </em>
          </h1>

          <p
            className="mx-auto mt-8 max-w-md text-base italic leading-8 md:mx-0 md:text-lg"
            style={{ color: COLORS.textSecondary }}
          >
            Explore the latest Bajaj Chetak electric scooters with transparent
            pricing, finance options and instant booking.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4 md:justify-start">
            <button className="rounded-full bg-black px-8 py-4 text-white transition hover:opacity-90">
              Explore Models
            </button>

            <button className="rounded-full border border-black px-8 py-4 transition hover:bg-black hover:text-white">
              Book Scooter
            </button>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center">
          <div className="flex flex-col items-center">
            <Image
              src="https://res.cloudinary.com/dliqhvxsa/image/upload/v1783955887/ChatGPT_Image_Jul_13_2026_08_39_15_PM_anze4q.png"
              alt="Bajaj Chetak"
              width={900}
              height={900}
              priority
              className="h-auto w-[280px] object-contain transition-transform duration-500 hover:scale-[1.02] sm:w-[340px] md:w-[420px] lg:w-[520px] xl:w-[580px]"
            />
            <div className="flex md:flex-row flex-col gap-2  items-center justify-between w-full">
              <h1 className={`${cormorant.className} font-bold text-xl text-gray-600`}>
                Featured Model: Chetak.3503 - Indigo Blue
              </h1>

              <div className="flex gap-2">
                <div className="w-5 h-5 rounded-full bg-black border-2 border-black cursor-pointer" />
                <div className="w-5 h-5 rounded-full bg-gray-300 border-2 border-gray-300 cursor-pointer" />
                <div className="w-5 h-5 rounded-full bg-white border-2 border-gray-300 cursor-pointer" />
                <div className="w-5 h-5 rounded-full bg-[#4B0082] border-2 border-[#4B0082] cursor-pointer" />
              </div>
            </div>
            <div className="mt-4 h-px w-full bg-gray-300"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;