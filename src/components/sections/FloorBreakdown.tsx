"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import GoldDivider from "@/components/ui/GoldDivider";

const floors = [
  {
    id: "G",
    label: "Ground Floor",
    area: "~4,000 sq ft",
    ceiling: "14 ft clear height",
    bestFor: ["Supermarket", "Showroom", "Bank Branch", "Pharmacy"],
    features: ["Highway-facing glass frontage", "Direct vehicle access", "Loading bay provision", "High pedestrian visibility"],
    accentColor: "#C9A84C",
  },
  {
    id: "F1",
    label: "First Floor",
    area: "~4,000 sq ft",
    ceiling: "12 ft clear height",
    bestFor: ["Clinic / Diagnostic", "Food Court", "Gym", "Co-working"],
    features: ["Commercial elevator access", "Staircase connectivity", "Natural light on two sides", "Column-free span available"],
    accentColor: "#9B7EBD",
  },
  {
    id: "F2",
    label: "Second Floor",
    area: "~4,000 sq ft",
    ceiling: "12 ft clear height",
    bestFor: ["Hospital / Specialty OPD", "Training Centre", "Office Suite", "Banquet / Event"],
    features: ["Elevator & staircase access", "Terrace connectivity", "Flexible partition layouts", "High conversion potential"],
    accentColor: "#4CAF50",
  },
  {
    id: "RT",
    label: "Rooftop Terrace",
    area: "Open deck",
    ceiling: "Open sky",
    bestFor: ["Restaurant / Café", "Event Space", "Solar potential", "Billboard / Signage"],
    features: ["360-degree visibility", "City skyline exposure", "Evening economy use", "Highest brand visibility tier"],
    accentColor: "#E87040",
  },
];

function FloorCard({ floor, index }: { floor: (typeof floors)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="glass rounded-2xl overflow-hidden hover-lift cursor-default"
    >
      {/* Top accent */}
      <div className="h-0.5 w-full" style={{ background: floor.accentColor }} />

      <div className="p-8 flex flex-col gap-6">
        {/* Floor id + label */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span
              className="font-mono text-xs font-medium px-3 py-1.5 rounded-full"
              style={{
                color: floor.accentColor,
                background: `${floor.accentColor}18`,
                border: `1px solid ${floor.accentColor}33`,
              }}
            >
              {floor.id}
            </span>
            <h3 className="font-display text-2xl font-light text-ivory">{floor.label}</h3>
          </div>
          <div className="text-right">
            <p className="font-display text-lg text-ivory/80">{floor.area}</p>
            <p className="font-mono text-[10px] text-ivory/25 tracking-wider">{floor.ceiling}</p>
          </div>
        </div>

        <div className="h-px bg-white/5" />

        <div className="grid grid-cols-2 gap-6">
          {/* Best for */}
          <div>
            <p className="font-mono text-[9px] text-ivory/25 uppercase tracking-widest mb-3">
              Best For
            </p>
            <div className="flex flex-col gap-2">
              {floor.bestFor.map((b, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span
                    className="w-1 h-1 rounded-full shrink-0"
                    style={{ background: floor.accentColor }}
                  />
                  <span className="font-sans text-sm text-ivory/60 font-light">{b}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Features */}
          <div>
            <p className="font-mono text-[9px] text-ivory/25 uppercase tracking-widest mb-3">
              Infrastructure
            </p>
            <div className="flex flex-col gap-2">
              {floor.features.map((f, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-ivory/20">—</span>
                  <span className="font-sans text-xs text-ivory/40 font-light">{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function FloorBreakdown() {
  return (
    <section className="relative bg-charcoal py-32 overflow-hidden">
      <div
        className="orb absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[300px] opacity-4"
        style={{ background: "radial-gradient(ellipse, #C9A84C 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection>
          <SectionLabel number="05" text="Floor Plan" />
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <h2 className="font-display text-5xl md:text-7xl font-light text-ivory leading-[1.0]">
              Four Floors.
              <br />
              <span className="text-gold-light italic">Infinite Configurations.</span>
            </h2>
            <div className="glass-gold px-6 py-4 rounded-xl md:text-right">
              <p className="font-display text-3xl font-light text-ivory">12,000</p>
              <p className="font-mono text-[10px] text-gold/60 tracking-widest uppercase mt-1">
                Total sq ft across 3 commercial floors
              </p>
            </div>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6">
          {floors.map((floor, i) => (
            <FloorCard key={floor.id} floor={floor} index={i} />
          ))}
        </div>

        {/* Floor diagram */}
        <AnimatedSection delay={0.3}>
          <div className="mt-10 glass rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative">
            <div
              className="orb absolute right-0 top-1/2 -translate-y-1/2 w-64 h-64 opacity-10"
              style={{ background: "radial-gradient(circle, #C9A84C 0%, transparent 70%)" }}
            />
            <div>
              <p className="font-mono text-[9px] text-ivory/25 uppercase tracking-widest mb-3">
                Floor Stack Visualisation
              </p>
              <div className="flex flex-col gap-1.5">
                {[
                  { label: "Rooftop Terrace", w: "w-full", color: "#E87040" },
                  { label: "Second Floor — 4,000 sq ft", w: "w-full", color: "#4CAF50" },
                  { label: "First Floor — 4,000 sq ft", w: "w-full", color: "#9B7EBD" },
                  { label: "Ground Floor — 4,000 sq ft", w: "w-full", color: "#C9A84C" },
                ].map((f, i) => (
                  <motion.div
                    key={i}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.2 }}
                  >
                    <div
                      className="h-8 rounded flex items-center px-4"
                      style={{
                        background: `${f.color}18`,
                        border: `1px solid ${f.color}33`,
                        minWidth: "240px",
                      }}
                    >
                      <span className="font-mono text-[10px] tracking-wider" style={{ color: f.color }}>
                        {f.label}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4 md:text-right relative z-10">
              <div>
                <p className="font-display text-4xl font-light text-ivory">30 Cents</p>
                <p className="font-mono text-[10px] text-ivory/25 uppercase tracking-widest mt-1">
                  Land parcel with surface parking
                </p>
              </div>
              <div>
                <p className="font-display text-4xl font-light text-ivory">G+3</p>
                <p className="font-mono text-[10px] text-ivory/25 uppercase tracking-widest mt-1">
                  Plus rooftop — commercially permitted
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>

      <div className="mt-32">
        <GoldDivider />
      </div>
    </section>
  );
}
