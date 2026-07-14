import React from 'react'
import { Cormorant_Garamond, Playfair_Display } from "next/font/google";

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
const SectionHeading = ({ text }) => {
    return (
        <h1
            className={`${cormorant.className}
            italic
            text-[52px]
            leading-[0.98]
            tracking-tight
          text-[#111111]
            sm:text-[42px]
            md:text-[52px]
            lg:text-[62px]
            xl:text-[72px]`}
        >
            {text}
        </h1>
    )
}

export default SectionHeading