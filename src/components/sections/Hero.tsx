"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const metrics = [
    { value: "12,000", unit: "sq ft", label: "Built-up Area" },
    { value: "30", unit: "cent", label: "Land Parcel" },
    { value: "4", unit: "floors", label: "Commercial Floors" },
    { value: "₹3.5L", unit: "/mo", label: "Lease Rate" },
  ];

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y, scale }}
      >
        {/* Dark base */}
        <div className="absolute inset-0 bg-obsidian" />

        {/* Grid */}
        <div className="absolute inset-0 grid-bg opacity-60" />

        {/* Gold orbs */}
        <div
          className="orb absolute top-1/4 left-1/4 w-[600px] h-[600px] opacity-10"
          style={{ background: "radial-gradient(circle, #C9A84C 0%, transparent 70%)" }}
        />
        <div
          className="orb absolute bottom-1/4 right-1/4 w-[400px] h-[400px] opacity-6"
          style={{ background: "radial-gradient(circle, #E8C97A 0%, transparent 70%)" }}
        />

        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/60 via-transparent to-obsidian" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/40 via-transparent to-obsidian/40" />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 flex flex-col items-center text-center px-6 max-w-6xl mx-auto"
        style={{ opacity }}
      >
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="label-pill mb-10"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse-gold inline-block" />
          Premium Commercial Asset — Karuvannur, Thrissur
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-display font-light leading-[0.9] tracking-tight"
          style={{ fontSize: "clamp(3.5rem, 10vw, 9rem)" }}
        >
          <span className="block text-ivory">Kallery</span>
          <span className="block text-shimmer">Galleria</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="font-sans text-ivory/50 text-lg md:text-xl font-light mt-8 max-w-2xl tracking-wide"
        >
          Institutional-grade commercial architecture at the
          Puthenthodu highway junction — built for high-yield enterprise.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row gap-4 mt-12"
        >
          <a
            href="#overview"
            className="cta-primary px-10 py-4 rounded-full text-obsidian font-sans font-semibold text-sm tracking-widest uppercase"
          >
            Explore Asset
          </a>
          <a
            href="tel:+919495040824"
            className="glass px-10 py-4 rounded-full text-ivory/80 font-sans font-medium text-sm tracking-widest uppercase hover:bg-white/8 transition-colors"
          >
            Contact Now
          </a>
        </motion.div>

        {/* Metrics bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-px mt-20 w-full max-w-4xl"
          style={{
            background: "rgba(201,168,76,0.15)",
            borderRadius: "16px",
            overflow: "hidden",
          }}
        >
          {metrics.map((m, i) => (
            <div
              key={i}
              className="glass flex flex-col items-center justify-center py-6 px-4 hover:bg-white/5 transition-colors"
            >
              <div className="flex items-baseline gap-1">
                <span className="font-display text-3xl md:text-4xl font-light text-shimmer">
                  {m.value}
                </span>
                <span className="font-mono text-xs text-gold/60 ml-1">{m.unit}</span>
              </div>
              <span className="font-mono text-[10px] text-ivory/30 uppercase tracking-widest mt-2">
                {m.label}
              </span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="font-mono text-[9px] text-ivory/20 tracking-[0.3em] uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-gold/40 to-transparent"
        />
      </motion.div>
    </section>
  );
}
