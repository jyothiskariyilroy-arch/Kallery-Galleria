"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import GoldDivider from "@/components/ui/GoldDivider";

const reasons = [
  {
    number: "01",
    headline: "Zero Infrastructure Wait",
    body: "Building permits cleared. Fire NOC obtained. Water and electrical connections live. Any tenant walks in and launches — no construction cycles, no bureaucratic delays.",
  },
  {
    number: "02",
    headline: "Highway Frontage Scarcity",
    body: "The Puthenthodu junction is a bottleneck node for three panchayats. Arterial commercial frontage of this scale does not recur — once occupied, it's locked for a decade.",
  },
  {
    number: "03",
    headline: "Parking as Competitive Moat",
    body: "In a market where vehicle ownership exceeds 425 per 1,000 residents, parking is the hidden determinant of footfall. Kallery Galleria's surface lot handles concurrent flow at scale.",
  },
  {
    number: "04",
    headline: "NRI-Driven Consumption Floor",
    body: "Gulf remittance households spend independently of local economic cycles. This creates a demand floor that most Indian retail markets simply don't have.",
  },
  {
    number: "05",
    headline: "Institutional Lease Yield",
    body: "At ₹3.5L/month on a 10-year lock-in, annualised yield clears 4.9% on sticker price — with built-in escalation clauses to hedge against inflation.",
  },
  {
    number: "06",
    headline: "Emerging Infrastructure Upside",
    body: "Proposed Irinjalakuda bypass and smart city extensions position this corridor for long-horizon appreciation beyond current valuations.",
  },
];

export default function WhyThis() {
  return (
    <section className="relative bg-charcoal py-32 overflow-hidden">
      <div
        className="orb absolute top-1/2 right-0 translate-y-[-50%] w-[700px] h-[700px] opacity-5"
        style={{ background: "radial-gradient(circle, #C9A84C 0%, transparent 65%)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection>
          <SectionLabel number="03" text="Investment Thesis" />
          <div className="mb-20">
            <h2 className="font-display text-5xl md:text-7xl font-light text-ivory leading-[1.0]">
              Six Reasons
              <br />
              <span className="text-gold-light italic">Investors Move Fast</span>
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 rounded-2xl overflow-hidden">
          {reasons.map((r, i) => (
            <AnimatedSection key={i} delay={i * 0.09}>
              <motion.div
                className="glass p-8 flex flex-col gap-5 h-full hover-lift cursor-default"
                whileHover={{ background: "rgba(245,240,232,0.04)" }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-gold/40 tracking-[0.3em]">
                    {r.number}
                  </span>
                  <span className="block w-6 h-px bg-gold/20" />
                </div>
                <h3 className="font-display text-2xl font-light text-ivory leading-snug">
                  {r.headline}
                </h3>
                <p className="font-sans text-sm text-ivory/40 font-light leading-relaxed flex-1">
                  {r.body}
                </p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* Pull quote */}
        <AnimatedSection delay={0.4}>
          <div className="mt-20 glass-gold rounded-2xl p-10 md:p-16 text-center relative overflow-hidden">
            <div
              className="orb absolute inset-0 opacity-10"
              style={{ background: "radial-gradient(ellipse at center, #C9A84C 0%, transparent 70%)" }}
            />
            <p className="font-display text-3xl md:text-5xl font-light text-ivory/90 italic leading-snug relative z-10 max-w-4xl mx-auto">
              "The Thrissur corridor is not an emerging market — 
              it is an <span className="text-shimmer">established economy</span> that has simply run out of quality commercial supply."
            </p>
            <p className="font-mono text-xs text-ivory/20 tracking-widest uppercase mt-6 relative z-10">
              Market Research Observation
            </p>
          </div>
        </AnimatedSection>
      </div>

      <div className="mt-32">
        <GoldDivider />
      </div>
    </section>
  );
}
