"use client";

import AtmosphericBackground from "@/components/ui/AtmosphericBackground";
import MainContainer from "@/components/MainContainer";
import SmoothScroll from "@/components/ui/SmoothScroll";

export default function Home() {
  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-[#050507] text-white selection:bg-[#b74b4b]/40 selection:text-white">
        <AtmosphericBackground />
        <MainContainer />
      </div>
    </SmoothScroll>
  );
}
