import COLORS from "@/consts/COLORS";
import React from "react";
import SectionHeading from "../SectionHeading";
import LineUpCard from "./cards/LineUpCard";

const LineUp = () => {
  return (
    <section className="min-h-screen bg-gray-50/5 px-5 py-12 sm:px-8 md:px-12 lg:px-20 lg:py-20">
      <p
        className="mb-4 text-[11px] uppercase tracking-[0.35em] sm:text-[12px]"
        style={{ color: COLORS.textSecondary }}
      >
        Line Up
      </p>

      <SectionHeading text="Four Scooters. One Promise" />

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2">
        <LineUpCard model="3503" price="₹1,52,000" />
        <LineUpCard model="3502" price="₹1,52,000" />
        <LineUpCard model="3501" price="₹1,52,000" />
        <LineUpCard model="2501" price="₹1,52,000" />
      </div>
    </section>
  );
};

export default LineUp; 