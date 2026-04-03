"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import GoldDivider from "@/components/ui/GoldDivider";

const swot = [
  {
    type: "S",
    category: "Strengths",
    color: "#4CAF50",
    borderClass: "swot-strength",
    items: [
      "Highway-fronting commercial building — irreplaceable location",
      "12,000 sq ft turnkey-ready with all clearances in place",
      "Surface parking accommodates 25+ vehicles simultaneously",
      "Structural quality suitable for heavy commercial use",
      "Clean title, registered ownership, no litigation",
    ],
  },
  {
    type: "W",
    category: "Weaknesses",
    color: "#FF6B6B",
    borderClass: "swot-weakness",
    items: [
      "Single tenant full-building lease limits diversification",
      "Smaller local economy versus Tier-1 metros",
      "No existing footfall — greenfield occupancy required",
      "Upper floors require strong elevator usage adoption",
    ],
  },
  {
    type: "O",
    category: "Opportunities",
    color: "#C9A84C",
    borderClass: "swot-opportunity",
    items: [
      "Organised retail gap in Irinjalakuda — zero modern anchor stores",
      "NRI investment appetite for tangible Kerala real estate rising",
      "Proposed bypass and smart city infrastructure will drive values",
      "Multi-tenancy option splits risk across floors and use cases",
      "Rooftop monetisation (F&B, billboard) adds a fourth revenue layer",
    ],
  },
  {
    type: "T",
    category: "Threats",
    color: "#9B59B6",
    borderClass: "swot-threat",
    items: [
      "New commercial supply may enter the corridor in 3–5 years",
      "Macro slowdown could compress discretionary retail spending",
      "Rising construction costs may affect future floor appreciation",
      "Competition from established Thrissur city centre retail",
    ],
  },
];

export default function SWOT() {
  return (
    <section className="relative bg-charcoal py-32 overflow-hidden">
      <div
        className="orb absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] opacity-4"
        style={{ background: "radial-gradient(ellipse, #C9A84C 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection>
          <SectionLabel number="07" text="SWOT Analysis" />
          <div className="mb-16">
            <h2 className="font-display text-5xl md:text-7xl font-light text-ivory leading-[1.0]">
              Honest
              <br />
              <span className="text-gold-light italic">Assessment</span>
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6">
          {swot.map((q, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <motion.div
                className={`glass rounded-2xl p-8 hover-lift cursor-default h-full ${q.borderClass}`}
                whileHover={{ background: "rgba(245,240,232,0.04)" }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <span
                    className="font-display text-4xl font-light"
                    style={{ color: q.color }}
                  >
                    {q.type}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-light text-ivory">
                      {q.category}
                    </h3>
                    <div
                      className="h-px w-12 mt-1.5"
                      style={{ background: q.color, opacity: 0.4 }}
                    />
                  </div>
                </div>

                <ul className="flex flex-col gap-3">
                  {q.items.map((item, j) => (
                    <motion.li
                      key={j}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: j * 0.07 + 0.2 }}
                      className="flex items-start gap-3"
                    >
                      <span
                        className="w-1 h-1 rounded-full mt-2 shrink-0"
                        style={{ background: q.color, opacity: 0.7 }}
                      />
                      <span className="font-sans text-sm text-ivory/55 font-light leading-relaxed">
                        {item}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* Summary bar */}
        <AnimatedSection delay={0.4}>
          <div className="mt-10 glass rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-sans text-ivory/50 text-sm font-light">
              Net verdict: Strengths and opportunities significantly outweigh risks for a 10-year horizon investor.
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <div className="flex gap-1">
                {[1,2,3,4,5].map(s => (
                  <span key={s} className="w-3 h-3 rounded-full" style={{ background: s <= 4 ? "#C9A84C" : "rgba(201,168,76,0.2)" }} />
                ))}
              </div>
              <span className="font-mono text-xs text-ivory/30 tracking-wider ml-2">4/5 Risk Score</span>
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
