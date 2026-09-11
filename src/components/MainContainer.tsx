"use client";

import Navbar from "@/components/layout/Navbar";
import SocialIcons from "@/components/ui/SocialIcons";
import Landing from "@/components/sections/Landing";
import About from "@/components/sections/About";
import WhatIDo from "@/components/sections/WhatIDo";
import Career from "@/components/sections/Career";
import Work from "@/components/sections/Work";
import Skills from "@/components/sections/Skills";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

const MainContainer = () => {
  return (
    <div className="container-main relative bg-transparent text-white overflow-x-hidden selection:bg-[#b74b4b]/40 selection:text-white">
      <Navbar />
      <SocialIcons />
      
      <main className="relative z-10 flex flex-col">
        <Landing />
        <About />
        <WhatIDo />
        <Career />
        <Work />
        <Skills />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default MainContainer;
