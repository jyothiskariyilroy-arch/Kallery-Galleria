"use client";

import { useLenis } from "@/hooks/useLenis";
import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/sections/Hero";
import Overview from "@/components/sections/Overview";
import MarketInsights from "@/components/sections/MarketInsights";
import WhyThis from "@/components/sections/WhyThis";
import UseCases from "@/components/sections/UseCases";
import FloorBreakdown from "@/components/sections/FloorBreakdown";
import Valuation from "@/components/sections/Valuation";
import SWOT from "@/components/sections/SWOT";
import FutureGrowth from "@/components/sections/FutureGrowth";
import Gallery from "@/components/sections/Gallery";
import FinalCTA from "@/components/sections/FinalCTA";

export default function Home() {
  useLenis();

  return (
    <main className="relative bg-obsidian overflow-hidden">
      <Navbar />
      <Hero />
      <Overview />
      <MarketInsights />
      <WhyThis />
      <UseCases />
      <FloorBreakdown />
      <Valuation />
      <SWOT />
      <FutureGrowth />
      <Gallery />
      <FinalCTA />
    </main>
  );
}
