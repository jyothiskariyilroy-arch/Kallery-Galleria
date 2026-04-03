"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import GoldDivider from "@/components/ui/GoldDivider";

const galleryItems = [
  { label: "Highway Frontage", span: "md:col-span-2 md:row-span-2", aspect: "aspect-[4/3]" },
  { label: "Entrance Lobby", span: "", aspect: "aspect-square" },
  { label: "Ground Floor Interior", span: "", aspect: "aspect-square" },
  { label: "First Floor", span: "", aspect: "aspect-square" },
  { label: "Rooftop View", span: "", aspect: "aspect-square" },
  { label: "Parking Area", span: "md:col-span-2", aspect: "aspect-[16/7]" },
];

// Procedural pattern placeholder
function GalleryPlaceholder({
  label,
  index,
}: {
  label: string;
  index: number;
}) {
  const patterns = [
    // Pattern: diagonal lines
    `repeating-linear-gradient(45deg, rgba(201,168,76,0.06) 0px, rgba(201,168,76,0.06) 1px, transparent 1px, transparent 20px)`,
    // Pattern: grid
    `linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px)`,
    // Pattern: radial
    `radial-gradient(circle at 50% 50%, rgba(201,168,76,0.1) 0%, transparent 60%)`,
    // Pattern: cross hatch
    `repeating-linear-gradient(0deg, transparent, transparent 20px, rgba(201,168,76,0.04) 20px, rgba(201,168,76,0.04) 21px), repeating-linear-gradient(90deg, transparent, transparent 20px, rgba(201,168,76,0.04) 20px, rgba(201,168,76,0.04) 21px)`,
    // Pattern: dots
    `radial-gradient(circle, rgba(201,168,76,0.15) 1px, transparent 1px)`,
    // Pattern: horizontal
    `repeating-linear-gradient(0deg, rgba(201,168,76,0.05) 0px, rgba(201,168,76,0.05) 1px, transparent 1px, transparent 30px)`,
  ];

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-graphite">
      {/* Background pattern */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: patterns[index % patterns.length],
          backgroundSize: index === 1 ? "60px 60px" : index === 4 ? "20px 20px" : undefined,
        }}
      />

      {/* Corner brackets */}
      <div className="absolute top-4 left-4 w-6 h-6 border-t border-l border-gold/20" />
      <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-gold/20" />
      <div className="absolute bottom-4 left-4 w-6 h-6 border-b border-l border-gold/20" />
      <div className="absolute bottom-4 right-4 w-6 h-6 border-b border-r border-gold/20" />

      {/* Center label */}
      <div className="relative z-10 flex flex-col items-center gap-3 text-center px-6">
        <div className="w-10 h-px bg-gold/30" />
        <span className="font-mono text-[10px] text-ivory/25 uppercase tracking-[0.25em]">
          {label}
        </span>
        <span className="font-mono text-[9px] text-ivory/10 tracking-widest">
          Photography Coming
        </span>
      </div>
    </div>
  );
}

export default function Gallery() {
  return (
    <section id="gallery" className="relative bg-charcoal py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection>
          <SectionLabel number="09" text="Visual Tour" />
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <h2 className="font-display text-5xl md:text-7xl font-light text-ivory leading-[1.0]">
              See the
              <br />
              <span className="text-gold-light italic">Space</span>
            </h2>
            <p className="font-sans text-ivory/30 text-sm font-light max-w-xs leading-relaxed">
              Professional photography scheduled. Contact us to arrange a site visit.
            </p>
          </div>
        </AnimatedSection>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] md:auto-rows-[220px] gap-3">
          {galleryItems.map((item, i) => (
            <AnimatedSection
              key={i}
              delay={i * 0.07}
              className={`gallery-item rounded-xl overflow-hidden ${item.span}`}
            >
              <motion.div
                className="w-full h-full"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <GalleryPlaceholder label={item.label} index={i} />
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* Site visit CTA */}
        <AnimatedSection delay={0.4}>
          <div className="mt-10 glass rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-light text-ivory">
                Ready to walk the floor?
              </h3>
              <p className="font-sans text-sm text-ivory/40 font-light mt-1">
                Schedule a private site inspection at your convenience.
              </p>
            </div>
            <a
              href="tel:+919495040824"
              className="cta-primary px-10 py-4 rounded-full text-obsidian font-sans font-semibold text-sm tracking-widest uppercase shrink-0"
            >
              Book Site Visit
            </a>
          </div>
        </AnimatedSection>
      </div>

      <div className="mt-32">
        <GoldDivider />
      </div>
    </section>
  );
}
