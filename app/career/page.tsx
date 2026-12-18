"use client";

import React from "react";
import CareerHero from "@/components/career/CareerHero";
import CareerFeatures from "@/components/career/CareerFeatures";
import LifeAtTechomax from "@/components/career/LifeAtTechomax";
import BenefitsGrid from "@/components/career/BenefitsGrid";
import OpenPositions from "@/components/career/OpenPositions";
import CareerCTA from "@/components/career/CareerCTA";

export default function CareerPage() {
  const handleExplorePositions = () => {
    const el = document.getElementById("open-positions");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleJoinTeam = () => {
    const el = document.getElementById("why-join-us");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#111827] font-sans antialiased selection:bg-blue-600/20 selection:text-slate-800 overflow-clip">
      <CareerHero
        onExplorePositions={handleExplorePositions}
        onJoinTeam={handleJoinTeam}
      />
      <div id="why-join-us">
        <CareerFeatures />
      </div>
      <LifeAtTechomax />
      <BenefitsGrid />
      <div id="open-positions">
        <OpenPositions />
      </div>
      <CareerCTA onExplorePositions={handleExplorePositions} />
    </div>
  );
}
