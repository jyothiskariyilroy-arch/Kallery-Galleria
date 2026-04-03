"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import StatCounter from "@/components/ui/StatCounter";
import GoldDivider from "@/components/ui/GoldDivider";

const scenarios = [
  {
    title: "Lease — Full Building",
    highlight: true,
    items: [
      { label: "Monthly Rent", value: "₹3,50,000" },
      { label: "Security Deposit", value: "₹50,00,000" },
      { label: "Lock-in Period", value: "10 Years" },
      { label: "Annual Revenue", value: "₹42,00,000" },
      { label: "10-Year Gross Revenue", value: "₹4.2 Crores" },
    ],
    note: "Escalation clauses negotiable at Year 5",
  },
  {
    title: "Outright Sale",
    highlight: false,
    items: [
      { label: "Asking Price", value: "₹8.5 Crores" },
      { label: "Land Component", value: "~₹4 Crores" },
      { label: "Structure + Permits", value: "~₹4.5 Crores" },
      { label: "Price per Sq Ft", value: "₹7,083" },
      { label: "Stamp + Registration", value: "~6–8% of value" },
    ],
    note: "Includes all clearances, NOCs, and infrastructure",
  },
  {
    title: "NRI Investment (Floor Basis)",
    highlight: false,
    items: [
      { label: "Per Floor Price", value: "₹2.5–3 Crores" },
      { label: "Monthly Return / Floor", value: "₹1,00,000+" },
      { label: "Gross Yield", value: "~4.8–5.2% p.a." },
      { label: "Holding Period", value: "5–15 Years" },
      { label: "Capital Appreciation", value: "7–10% p.a. (est.)" },
    ],
    note: "Floor-wise sub-leasing permissible under current structure",
  },
];

export default function Valuation() {
  return (
    <section id="valuation" className="relative bg-obsidian py-32 overflow-hidden">
      <div
        className="orb absolute top-1/3 left-0 w-[600px] h-[600px] opacity-5"
        style={{ background: "radial-gradient(circle, #C9A84C 0%, transparent 60%)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection>
          <SectionLabel number="06" text="Valuation & Returns" />
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-20">
            <h2 className="font-display text-5xl md:text-7xl font-light text-ivory leading-[1.0]">
              The Numbers
              <br />
              <span className="text-gold-light italic">Don't Lie</span>
            </h2>
            <p className="font-sans text-ivory/40 text-sm font-light max-w-xs leading-relaxed">
              Conservative projections. Zero construction risk. Market-validated rental rates based on comparable Irinjalakuda commercial assets.
            </p>
          </div>
        </AnimatedSection>

        {/* Big headline stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 p-8 glass rounded-2xl">
          <AnimatedSection delay={0}>
            <StatCounter value={8} prefix="₹" suffix=" Cr" label="Sale Price" sublabel="Negotiable with serious intent" />
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <StatCounter value={350000} prefix="₹" label="Monthly Lease" sublabel="Full building, single tenant" />
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <StatCounter value={7083} prefix="₹" label="Per Sq Ft — Sale" sublabel="Below market replacement cost" />
          </AnimatedSection>
          <AnimatedSection delay={0.3}>
            <StatCounter value={5} suffix="%" label="Gross Yield" sublabel="On asking price, 10-yr lease" />
          </AnimatedSection>
        </div>

        {/* Scenario cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {scenarios.map((s, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <motion.div
                className={`rounded-2xl flex flex-col h-full hover-lift cursor-default overflow-hidden ${
                  s.highlight
                    ? "glass-gold"
                    : "glass"
                }`}
                whileHover={{ borderColor: s.highlight ? "rgba(201,168,76,0.4)" : "rgba(245,240,232,0.1)" }}
              >
                {s.highlight && (
                  <div className="h-0.5 bg-gradient-to-r from-gold to-gold-light" />
                )}
                <div className="p-8 flex flex-col gap-5 flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-light text-ivory">{s.title}</h3>
                    {s.highlight && (
                      <span className="label-pill text-[9px]">Preferred</span>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 flex-1">
                    {s.items.map((item, j) => (
                      <div
                        key={j}
                        className={`flex justify-between items-center py-2.5 ${
                          j < s.items.length - 1 ? "border-b border-white/5" : ""
                        }`}
                      >
                        <span className="font-mono text-[10px] text-ivory/30 uppercase tracking-wider">
                          {item.label}
                        </span>
                        <span
                          className={`font-sans text-sm font-medium ${
                            j === s.items.length - 1
                              ? "text-gold"
                              : "text-ivory/80"
                          }`}
                        >
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="font-sans text-xs text-ivory/25 font-light italic mt-2">
                    * {s.note}
                  </p>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* Comparable market note */}
        <AnimatedSection delay={0.4}>
          <div className="mt-10 grid md:grid-cols-3 gap-4">
            {[
              { loc: "Irinjalakuda Town Centre", rate: "₹45–65 / sq ft / mo", note: "Smaller units, no parking" },
              { loc: "Thrissur City Core", rate: "₹60–100 / sq ft / mo", note: "High congestion, limited frontage" },
              { loc: "Kallery Galleria Ask", rate: "₹29.16 / sq ft / mo", note: "Highway + parking — significant discount" },
            ].map((c, i) => (
              <div key={i} className="glass p-5 rounded-xl flex flex-col gap-2">
                <p className="font-mono text-[9px] text-ivory/20 uppercase tracking-widest">
                  Comparable
                </p>
                <p className="font-sans text-sm font-medium text-ivory/80">{c.loc}</p>
                <p
                  className={`font-display text-xl font-light ${
                    i === 2 ? "text-gold" : "text-ivory/50"
                  }`}
                >
                  {c.rate}
                </p>
                <p className="font-sans text-xs text-ivory/25">{c.note}</p>
              </div>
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
