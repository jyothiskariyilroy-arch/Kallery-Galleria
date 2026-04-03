"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import GoldDivider from "@/components/ui/GoldDivider";

const useCases = [
  {
    icon: "⊛",
    title: "Supermarket / Hypermarket",
    tag: "Highest Yield",
    tagColor: "text-emerald-400",
    tagBg: "bg-emerald-400/10 border-emerald-400/20",
    body:
      "Kerala's organised grocery penetration is accelerating. A 5,000–8,000 sq ft anchor supermarket targeting family weekly shopping fits this catchment perfectly. High-frequency footfall creates strong co-tenancy value for upper floors.",
    metrics: [
      { label: "Catchment Families", value: "10,600+" },
      { label: "Vehicle Access", value: "Highway" },
      { label: "Floor Suitability", value: "G+1" },
    ],
  },
  {
    icon: "⊕",
    title: "Multi-Specialty Clinic / Hospital",
    tag: "Inelastic Demand",
    tagColor: "text-blue-400",
    tagBg: "bg-blue-400/10 border-blue-400/20",
    body:
      "Diagnostic centres and specialty outpatient clinics are the fastest-growing commercial real estate category in Kerala. High-income, semi-urban populations with NRI families demand superior healthcare infrastructure locally.",
    metrics: [
      { label: "Healthcare Gap", value: "Significant" },
      { label: "Demographic", value: "Affluent" },
      { label: "Floor Suitability", value: "All Floors" },
    ],
  },
  {
    icon: "◈",
    title: "Automobile / Lifestyle Showroom",
    tag: "Premium Fit",
    tagColor: "text-gold",
    tagBg: "bg-gold/10 border-gold/20",
    body:
      "Vehicle ownership at 425 per 1,000 residents dwarfs national averages. Highway frontage with panoramic visibility and open display area makes Kallery Galleria a natural showroom for two-wheelers, cars, electronics, or lifestyle brands.",
    metrics: [
      { label: "Vehicle Density", value: "2.3× National" },
      { label: "Frontage", value: "Highway-Facing" },
      { label: "Floor Suitability", value: "Ground" },
    ],
  },
  {
    icon: "⬡",
    title: "Premium Gym / Wellness Centre",
    tag: "Recurring Revenue",
    tagColor: "text-purple-400",
    tagBg: "bg-purple-400/10 border-purple-400/20",
    body:
      "The aspirational middle class of the Thrissur belt — NRI families, young professionals, educated households — mirrors fitness spending patterns from Tier-1 cities with a 3–5 year lag. That lag is closing fast.",
    metrics: [
      { label: "Target Demographic", value: "25–45 yrs" },
      { label: "Membership Model", value: "Monthly ARR" },
      { label: "Floor Suitability", value: "Upper Floors" },
    ],
  },
];

export default function UseCases() {
  return (
    <section className="relative bg-obsidian py-32 overflow-hidden">
      <div
        className="orb absolute bottom-0 right-1/3 w-[500px] h-[500px] opacity-4"
        style={{ background: "radial-gradient(circle, #C9A84C 0%, transparent 60%)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection>
          <SectionLabel number="04" text="Use Cases" />
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-20">
            <h2 className="font-display text-5xl md:text-7xl font-light text-ivory leading-[1.0]">
              Formats That
              <br />
              <span className="text-gold-light italic">Win Here</span>
            </h2>
            <p className="font-sans text-ivory/40 text-sm font-light max-w-xs leading-relaxed">
              Four high-probability business models validated against catchment demographics and supply gap analysis.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6">
          {useCases.map((uc, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <motion.div
                className="glass rounded-2xl p-8 flex flex-col gap-6 h-full hover-lift cursor-default"
                whileHover={{ borderColor: "rgba(201,168,76,0.2)" }}
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="text-gold/50 text-2xl font-mono">{uc.icon}</span>
                    <h3 className="font-display text-2xl font-light text-ivory leading-snug">
                      {uc.title}
                    </h3>
                  </div>
                  <span
                    className={`shrink-0 label-pill border ${uc.tagBg} ${uc.tagColor}`}
                    style={{ fontSize: "9px" }}
                  >
                    {uc.tag}
                  </span>
                </div>

                {/* Body */}
                <p className="font-sans text-sm text-ivory/50 font-light leading-relaxed">
                  {uc.body}
                </p>

                {/* Metrics */}
                <div className="flex gap-6 pt-4 border-t border-white/5">
                  {uc.metrics.map((m, j) => (
                    <div key={j} className="flex flex-col gap-1">
                      <span className="font-mono text-[9px] text-ivory/20 uppercase tracking-widest">
                        {m.label}
                      </span>
                      <span className="font-sans text-sm font-medium text-ivory/80">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>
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
