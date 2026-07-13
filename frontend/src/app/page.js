import React from "react";
import NavBar from "./components/NavBar";
import Hero from "./components/Home/Hero";
import Divider from "./components/Divider";
import LineUp from "./components/Home/LineUp";

const page = () => {
  return (
    <>
      <NavBar />
      <Hero />
      <Divider/>
      <LineUp/>
    </>
  );
};

export default page;
