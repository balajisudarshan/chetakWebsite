import React from "react";
import { cormorant, playfair, ibmPlexMono } from "@/lib/fonts";
import Image from "next/image";
import Divider from "../../Divider";

const LineUpCard = ({ model, price }) => {
  return (
    <div className="border-t border-[#bfbfbf] p-6 sm:p-8 lg:p-10 md:odd:border-r">
      <div className="flex items-center justify-between">
        <span
          className={`${ibmPlexMono.className} text-[11px] uppercase tracking-[0.18em] text-[#6a6a6a]`}
        >
          Model · {model}
        </span>

        <span
          className={`${ibmPlexMono.className} text-[11px] uppercase tracking-[0.18em] text-[#6a6a6a]`}
        >
          {price}
        </span>
      </div>

      <h2
        className={`${playfair.className} mt-3 text-3xl leading-none sm:text-4xl lg:text-[42px]`}
      >
        Chetak {model}
      </h2>

      <div className="relative mx-auto mt-8 flex justify-center">
        <div className="absolute bottom-4 left-1/2 h-7 w-52 -translate-x-1/2 rounded-full bg-black/50 blur-xl"></div>

        <Image
          src="https://res.cloudinary.com/dliqhvxsa/image/upload/v1783955887/ChatGPT_Image_Jul_13_2026_08_39_15_PM_anze4q.png"
          alt="Bajaj Chetak"
          width={500}
          height={500}
          priority
          className="relative z-10 h-auto w-[220px] object-contain transition-transform duration-500 hover:scale-[1.03] sm:w-[260px] lg:w-[300px]"
        />
      </div>

      <div className="my-8">
        <Divider />
      </div>

      <div className="flex items-center justify-between">
        <h3
          className={`${cormorant.className} text-xl italic sm:text-2xl`}
        >
          Details
        </h3>

        <span
          className={`${ibmPlexMono.className} text-[11px] uppercase tracking-[0.18em] text-[#8a8a8a]`}
        >
          Premium Electric
        </span>
      </div>
    </div>
  );
};

export default LineUpCard;