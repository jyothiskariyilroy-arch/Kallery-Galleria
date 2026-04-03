"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import GoldDivider from "@/components/ui/GoldDivider";

const timeline = [
  {
    year: "2025–26",
    title: "Occupancy Phase",
    body: "Anchor tenant establishes operations. Footfall data begins accumulating. Brand presence on highway corridor established. Ground floor lease stabilises revenue.",
    status: "Now",
    statusColor: "#C9A84C",
  },
  {
    year: "2027–28",
    title: "Infrastructure Unlock",
    body: "Proposed Irinjalakuda Smart City project advances. Feeder road improvements reduce bypass travel. Population of Porathissery panchayat projected to cross 25,000.",
    status: "Near Term",
    statusColor: "#4CAF50",
  },
  {
    year: "2029–30",
    title: "Corridor Maturation",
    body: "Puthenthodu junction emerges as a defined commercial node — not just a pass-through. Co-tenant demand for upper floors drives rental escalation. Floor-by-floor sub-leasing viable.",
    status: "Mid Horizon",
    statusColor: "#9B7EBD",
  },
  {
    year: "2033+",
    title: "Capital Appreciation Play",
    body: "10-year lease cycle concludes. Asset re-valued at prevailing market rates. Conservative 7–10% p.a. appreciation implies ₹16–20 Cr floor value by this horizon.",
    status: "Long Horizon",
    statusColor: "#E87040",
  },
];

const megaTrends = [
  {
    icon: "⊛",
    title: "Organised Retail Migration",
    body: "India's organised retail penetration in Kerala is still below 35% — growing at 12% YoY. The window for premium first-mover positioning is open for 3–5 more years.",
  },
  {
    icon: "⊕",
    title: "Healthcare Infrastructure Deficit",
    body: "Diagnostic centres and specialty OPDs are the fastest-growing commercial real estate category in Kerala, with demand outpacing supply by 2:1 in semi-urban nodes.",
  },
  {
    icon: "◉",
    title: "NRI Capital Repatriation",
    body: "Kerala receives over ₹1 lakh crore in annual remittances. Tangible asset investment — particularly premium commercial real estate — is the primary destination for returning NRI wealth.",
  },
  {
    icon: "⬡",
    title: "Thrissur as a District Economy",
    body: "Thrissur's GSDP growth rate of 6.19% (FY25) outpaced the state average. Commercial activity in feeder towns like Irinjalakuda benefits directly from this district-level growth.",
  },
];

export default function FutureGrowth() {
  return (
    <section className="relative bg-obsidian py-32 overflow-hidden">
      <div
        className="orb absolute top-0 right-0 w-[600px] h-[600px] opacity-5"
        style={{ background: "radial-gradient(circle, #C9A84C 0%, transparent 60%)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection>
          <SectionLabel number="08" text="Growth Trajectory" />
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-20">
            <h2 className="font-display text-5xl md:text-7xl font-light text-ivory leading-[1.0]">
              The Coming
              <br />
              <span className="text-gold-light italic">Decade</span>
            </h2>
            <p className="font-sans text-ivory/40 text-sm font-light max-w-xs leading-relaxed">
              Long-horizon asset appreciation driven by structural tailwinds — not speculation.
            </p>
          </div>
        </AnimatedSection>

        {/* Timeline */}
        <div className="relative mb-24">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold/30 via-gold/10 to-transparent hidden md:block" />

          <div className="flex flex-col gap-8">
            {timeline.map((t, i) => (
              <AnimatedSection key={i} delay={i * 0.12} direction={i % 2 === 0 ? "left" : "right"}>
                <div className={`relative flex flex-col md:flex-row gap-8 ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
                  {/* Content card */}
                  <div className="flex-1">
                    <motion.div
                      className="glass rounded-2xl p-8 hover-lift cursor-default"
                      whileHover={{ background: "rgba(245,240,232,0.04)" }}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-display text-3xl font-light text-ivory/80">{t.year}</span>
                        <span
                          className="label-pill text-[9px]"
                          style={{ color: t.statusColor, borderColor: `${t.statusColor}33`, background: `${t.statusColor}12` }}
                        >
                          {t.status}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-light text-ivory mb-3">{t.title}</h3>
                      <p className="font-sans text-sm text-ivory/45 font-light leading-relaxed">{t.body}</p>
                    </motion.div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden md:flex items-start justify-center w-12 shrink-0 pt-8">
                    <div
                      className="w-3 h-3 rounded-full border-2 bg-obsidian"
                      style={{ borderColor: t.statusColor }}
                    />
                  </div>

                  {/* Spacer */}
                  <div className="flex-1 hidden md:block" />
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>

        {/* Mega trends grid */}
        <AnimatedSection>
          <h3 className="font-display text-3xl font-light text-ivory/60 mb-8">
            Structural <span className="text-gold-light italic">Tailwinds</span>
          </h3>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {megaTrends.map((trend, i) => (
            <AnimatedSection key={i} delay={i * 0.09}>
              <motion.div
                className="glass rounded-xl p-6 flex flex-col gap-4 h-full hover-lift cursor-default"
                whileHover={{ borderColor: "rgba(201,168,76,0.15)" }}
              >
                <span className="text-gold/40 text-2xl font-mono">{trend.icon}</span>
                <h4 className="font-display text-lg font-light text-ivory leading-snug">{trend.title}</h4>
                <p className="font-sans text-xs text-ivory/40 font-light leading-relaxed">{trend.body}</p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      <div className="mt-32">
        <GoldDivider />
      </div>
    </section>
  );
}
