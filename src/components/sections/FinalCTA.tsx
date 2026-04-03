"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import AnimatedSection from "@/components/ui/AnimatedSection";

const contactDetails = [
  { label: "Phone / WhatsApp", value: "+91 9495040824", href: "tel:+919495040824" },
  { label: "Location", value: "Puthenthodu, Karuvannur, Thrissur", href: "https://maps.google.com/?q=Karuvannur,Thrissur" },
  { label: "Property Type", value: "Commercial Building — G+3", href: undefined },
];

export default function FinalCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  return (
    <section id="contact" ref={ref} className="relative bg-obsidian pt-32 pb-0 overflow-hidden">
      {/* Background orbs */}
      <div
        className="orb absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] opacity-8"
        style={{ background: "radial-gradient(ellipse, #C9A84C 0%, transparent 60%)" }}
      />
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Main statement */}
        <motion.div
          style={{ y, opacity }}
          className="text-center mb-20"
        >
          <p className="label-pill mx-auto mb-10 inline-flex">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse-gold" />
            Available Now — Lease or Sale
          </p>

          <h2
            className="font-display font-light text-ivory leading-[0.92] mx-auto mb-8"
            style={{ fontSize: "clamp(2.5rem, 7vw, 7rem)", maxWidth: "18ch" }}
          >
            This is not just{" "}
            <span className="text-gold-light italic">a building</span>
            <br />
            — it's a{" "}
            <span className="text-shimmer">high-yield</span>
            <br />
            commercial asset.
          </h2>

          <p className="font-sans text-ivory/40 text-lg font-light max-w-2xl mx-auto leading-relaxed">
            12,000 sq ft of institutional-grade commercial space. Highway frontage. Full regulatory clearance. 
            Parking at scale. One decade of locked-in cash flow — or an outright acquisition at below-replacement cost.
          </p>
        </motion.div>

        {/* CTA block */}
        <AnimatedSection delay={0.2}>
          <div className="glass-gold rounded-3xl p-10 md:p-16 mb-10 relative overflow-hidden">
            <div
              className="orb absolute -right-20 -bottom-20 w-80 h-80 opacity-15"
              style={{ background: "radial-gradient(circle, #C9A84C 0%, transparent 70%)" }}
            />

            <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
              {/* Left: Contact details */}
              <div className="flex flex-col gap-6">
                <div>
                  <h3 className="font-display text-3xl font-light text-ivory mb-2">
                    Start the Conversation
                  </h3>
                  <p className="font-sans text-sm text-ivory/40 font-light">
                    Direct line to the property owner. No brokers. No delays.
                  </p>
                </div>

                <div className="flex flex-col gap-4">
                  {contactDetails.map((c, i) => (
                    <div key={i} className="flex flex-col gap-0.5">
                      <span className="font-mono text-[9px] text-ivory/20 uppercase tracking-widest">
                        {c.label}
                      </span>
                      {c.href ? (
                        <a
                          href={c.href}
                          className="font-sans text-base text-ivory/80 hover:text-gold transition-colors font-light"
                          target={c.href.startsWith("http") ? "_blank" : undefined}
                          rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        >
                          {c.value}
                        </a>
                      ) : (
                        <span className="font-sans text-base text-ivory/80 font-light">
                          {c.value}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: CTA buttons */}
              <div className="flex flex-col gap-4">
                <a
                  href="tel:+919495040824"
                  className="cta-primary w-full text-center px-10 py-5 rounded-2xl text-obsidian font-sans font-semibold text-base tracking-widest uppercase"
                >
                  Call Now
                </a>
                <a
                  href="https://wa.me/919495040824?text=Hi%2C%20I%27m%20interested%20in%20Kallery%20Galleria%20commercial%20property%20at%20Karuvannur%2C%20Thrissur."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass w-full text-center px-10 py-5 rounded-2xl text-ivory/70 hover:text-ivory font-sans font-medium text-base tracking-widest uppercase transition-colors"
                >
                  WhatsApp Enquiry
                </a>
                <p className="font-mono text-[10px] text-ivory/20 text-center tracking-wider">
                  Serious enquiries only. Site visits by appointment.
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Key numbers recap */}
        <AnimatedSection delay={0.3}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/4 rounded-2xl overflow-hidden mb-20">
            {[
              { v: "12,000", u: "sq ft", l: "Built-up Area" },
              { v: "₹3.5L", u: "/mo", l: "Lease Rate" },
              { v: "₹8.5Cr", u: "", l: "Sale Price" },
              { v: "10", u: "yrs", l: "Lock-in Period" },
            ].map((s, i) => (
              <div key={i} className="glass py-6 px-4 text-center">
                <div className="flex items-baseline justify-center gap-1">
                  <span className="font-display text-2xl md:text-3xl font-light text-shimmer">{s.v}</span>
                  {s.u && <span className="font-mono text-xs text-gold/50">{s.u}</span>}
                </div>
                <p className="font-mono text-[9px] text-ivory/25 uppercase tracking-widest mt-1">{s.l}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col items-center md:items-start">
            <span className="font-display text-lg font-semibold tracking-widest text-gold-light uppercase">
              Kallery Galleria
            </span>
            <span className="font-mono text-[9px] tracking-[0.3em] text-ivory/20 uppercase mt-0.5">
              Puthenthodu, Karuvannur — Thrissur, Kerala
            </span>
          </div>
          <p className="font-mono text-[10px] text-ivory/15 tracking-wider text-center">
            Premium Commercial Asset Brochure — Confidential
          </p>
          <p className="font-mono text-[10px] text-ivory/15 tracking-wider">
            {new Date().getFullYear()} All rights reserved
          </p>
        </div>
      </footer>
    </section>
  );
}
