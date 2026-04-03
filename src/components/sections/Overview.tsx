"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import GoldDivider from "@/components/ui/GoldDivider";

const specs = [
  {
    icon: "◈",
    label: "Built-up Area",
    value: "12,000 sq ft",
    note: "Across 3 commercial floors",
  },
  {
    icon: "⬡",
    label: "Land Parcel",
    value: "30 Cents",
    note: "Ample surface parking",
  },
  {
    icon: "◉",
    label: "Highway Frontage",
    value: "Main Road",
    note: "Puthenthodu, Karuvannur",
  },
  {
    icon: "◈",
    label: "Lease Rate",
    value: "₹3.5 Lakhs/mo",
    note: "₹29.16 per sq ft — market competitive",
  },
  {
    icon: "⬡",
    label: "Sale Price",
    value: "₹8.5 Crores",
    note: "Land + structure, permit-cleared",
  },
  {
    icon: "◉",
    label: "Lock-in Period",
    value: "10 Years",
    note: "Security deposit: ₹50L",
  },
];

const features = [
  { label: "Commercial Elevator", icon: "↕" },
  { label: "Fire Safety NOC", icon: "⊛" },
  { label: "Rooftop Terrace", icon: "◻" },
  { label: "Modern Washrooms", icon: "⊕" },
  { label: "Electricity Ready", icon: "⊙" },
  { label: "Water Supply", icon: "⊘" },
  { label: "Bus Connectivity", icon: "⊞" },
  { label: "Building Permits", icon: "⊟" },
];

export default function Overview() {
  return (
    <section id="overview" className="relative bg-charcoal py-32 overflow-hidden">
      {/* Background detail */}
      <div
        className="orb absolute top-0 right-0 w-[800px] h-[400px] opacity-5"
        style={{ background: "radial-gradient(ellipse, #C9A84C 0%, transparent 60%)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection>
          <SectionLabel number="01" text="Property Overview" />
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <h2 className="font-display text-5xl md:text-7xl font-light text-ivory leading-[1.0]">
              The Asset
              <br />
              <span className="text-gold-light italic">Defined</span>
            </h2>
            <p className="font-sans text-ivory/50 text-base font-light max-w-sm md:text-right leading-relaxed">
              Newly constructed. Fully compliant. Turnkey-ready. Zero gestation for any business operator.
            </p>
          </div>
        </AnimatedSection>

        {/* Specs grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 rounded-2xl overflow-hidden mb-6">
          {specs.map((spec, i) => (
            <AnimatedSection key={i} delay={i * 0.08}>
              <motion.div
                className="glass-gold p-8 hover-lift cursor-default flex flex-col gap-3 h-full"
                whileHover={{ background: "rgba(201,168,76,0.08)" }}
              >
                <span className="text-gold/50 text-xl font-mono">{spec.icon}</span>
                <div>
                  <p className="font-mono text-[10px] text-ivory/30 uppercase tracking-widest mb-2">
                    {spec.label}
                  </p>
                  <p className="font-display text-3xl font-medium text-ivory leading-none">
                    {spec.value}
                  </p>
                  <p className="font-sans text-sm text-ivory/40 mt-2 font-light">
                    {spec.note}
                  </p>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* Features pill row */}
        <AnimatedSection delay={0.5}>
          <div className="flex flex-wrap gap-2 mt-8">
            <span className="font-mono text-[10px] text-ivory/20 uppercase tracking-widest flex items-center mr-2">
              Included
            </span>
            {features.map((f, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.05 }}
                className="glass flex items-center gap-2 px-4 py-2 rounded-full text-ivory/60 text-xs font-mono hover:text-ivory/90 hover:border-gold/30 transition-colors cursor-default"
              >
                <span className="text-gold/50 text-xs">{f.icon}</span>
                {f.label}
              </motion.span>
            ))}
          </div>
        </AnimatedSection>
      </div>

      <div className="mt-32">
        <GoldDivider />
      </div>
    </section>
  );
}
