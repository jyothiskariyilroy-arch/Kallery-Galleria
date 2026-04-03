"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import StatCounter from "@/components/ui/StatCounter";
import GoldDivider from "@/components/ui/GoldDivider";

const bars = [
  { label: "Vehicle ownership per 1,000 people", value: 425, max: 500, note: "vs. 185 national avg" },
  { label: "Literacy rate — Irinjalakuda", value: 96, max: 100, note: "% literate" },
  { label: "Female sex ratio", value: 1142, max: 1200, note: "per 1,000 males (NRI outmigration effect)" },
  { label: "Service sector share of GSVA", value: 63, max: 100, note: "% — high consumption economy" },
  { label: "4-wheeler ownership in catchment", value: 30, max: 100, note: "% of ~10,600 families" },
];

function BarStat({ label, value, max, note, delay = 0 }: { label: string; value: number; max: number; note: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="flex flex-col gap-2">
      <div className="flex justify-between items-baseline">
        <span className="font-sans text-sm text-ivory/60 font-light">{label}</span>
        <span className="font-mono text-xs text-gold">{value}{value <= 100 ? "%" : ""}</span>
      </div>
      <div className="h-px w-full bg-white/8 relative overflow-visible">
        <motion.div
          className="absolute top-0 left-0 h-px bg-gradient-to-r from-gold to-gold-light"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: value / max } : { scaleX: 0 }}
          transition={{ duration: 1.4, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ transformOrigin: "left", width: "100%" }}
        />
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-gold"
          initial={{ left: "0%", opacity: 0 }}
          animate={inView ? { left: `${(value / max) * 100}%`, opacity: 1 } : {}}
          transition={{ duration: 1.4, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ marginLeft: "-3px" }}
        />
      </div>
      <span className="font-mono text-[10px] text-ivory/20 tracking-wide">{note}</span>
    </div>
  );
}

export default function MarketInsights() {
  return (
    <section id="market" className="relative bg-obsidian py-32 overflow-hidden">
      <div
        className="orb absolute bottom-0 left-0 w-[600px] h-[600px] opacity-5"
        style={{ background: "radial-gradient(circle, #C9A84C 0%, transparent 60%)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection>
          <SectionLabel number="02" text="Market Intelligence" />
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-20">
            <h2 className="font-display text-5xl md:text-7xl font-light text-ivory leading-[1.0]">
              The Kerala
              <br />
              <span className="text-gold-light italic">Paradox</span>
            </h2>
            <p className="font-sans text-ivory/40 text-base font-light max-w-md leading-relaxed">
              A geographically small market with metropolitan spending power — 
              driven by NRI remittances, exceptional literacy, and organized retail appetite.
            </p>
          </div>
        </AnimatedSection>

        {/* Big stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24">
          <AnimatedSection delay={0}>
            <StatCounter value={24900} prefix="" label="Population" sublabel="Porathissery 2026 (proj.)" />
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <StatCounter value={10600} label="Families" sublabel="Irinjalakuda municipality" />
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <StatCounter value={75000} prefix="₹" label="Avg Monthly Income" sublabel="Established households" />
          </AnimatedSection>
          <AnimatedSection delay={0.3}>
            <StatCounter value={619} label="Kerala GSDP Growth" suffix="%" sublabel="FY 2024-25 (basis points)" />
          </AnimatedSection>
        </div>

        <div className="h-px w-full bg-white/5 mb-24" />

        {/* Two column layout */}
        <div className="grid md:grid-cols-2 gap-16">
          {/* Bar stats */}
          <AnimatedSection>
            <h3 className="font-display text-2xl text-ivory/70 font-light mb-10">
              Demographic Indicators
            </h3>
            <div className="flex flex-col gap-8">
              {bars.map((bar, i) => (
                <BarStat key={i} {...bar} delay={i * 0.1 + 0.2} />
              ))}
            </div>
          </AnimatedSection>

          {/* Qualitative insights */}
          <AnimatedSection delay={0.2}>
            <h3 className="font-display text-2xl text-ivory/70 font-light mb-10">
              Consumer Behaviour Signals
            </h3>
            <div className="flex flex-col gap-4">
              {[
                {
                  heading: "NRI Remittance Economy",
                  body: "Gulf diaspora inflows create disposable incomes that are structurally decoupled from local employment — sustaining premium consumption even during economic downturns.",
                },
                {
                  heading: "Female-Led Household Spending",
                  body: "With 1,142 women per 1,000 men — among the highest ratios in India — retail purchasing decisions are predominantly made by women in this market.",
                },
                {
                  heading: "Organized Retail Migration",
                  body: "Consumers are rapidly abandoning fragmented street vendors for air-conditioned, vehicle-accessible, branded retail environments. Supermarket and showroom formats dominate.",
                },
                {
                  heading: "Parking-Driven Footfall",
                  body: "Legacy high-street markets suffer chronic parking deficits. Properties with dedicated parking naturally siphon vehicular consumers — the dominant shopping demographic.",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.1 + 0.3, duration: 0.6 }}
                  className="glass p-5 rounded-xl hover-lift"
                >
                  <div className="flex items-start gap-3">
                    <span className="w-1 h-1 rounded-full bg-gold mt-2.5 shrink-0" />
                    <div>
                      <p className="font-sans text-sm font-medium text-ivory/90 mb-1.5">
                        {item.heading}
                      </p>
                      <p className="font-sans text-xs text-ivory/40 font-light leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>

      <div className="mt-32">
        <GoldDivider />
      </div>
    </section>
  );
}
