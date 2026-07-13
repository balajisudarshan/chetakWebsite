import COLORS from '@/consts/COLORS'
import React from 'react'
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

const LineUp = () => {
    return (
        <div className='min-h-screen p-20 bg-gray-50/5'>
            <p
                className="mb-6 text-[12px] uppercase tracking-[0.35em]"
                style={{ color: COLORS.textSecondary }}
            >
                Line Up
            </p>
            <h1
                className={`${cormorant.className}
  text-[52px]
  leading-[0.98]
  tracking-tight
  text-[#111111]
  sm:text-[42px]
  md:text-[52px]
  lg:text-[62px]
  xl:text-[72px]`}
            >
                Four Scooters. One Quiet Promise
            </h1>
        </div>
    )
}

export default LineUp