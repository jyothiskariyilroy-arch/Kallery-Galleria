"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { useCounter } from "@/hooks/useCounter";

interface StatCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  sublabel?: string;
  decimals?: number;
}

export default function StatCounter({
  value,
  suffix = "",
  prefix = "",
  label,
  sublabel,
  decimals = 0,
}: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const count = useCounter(value, 2200, inView);

  const display = decimals > 0
    ? (count / Math.pow(10, decimals)).toFixed(decimals)
    : count.toLocaleString("en-IN");

  return (
    <div ref={ref} className="flex flex-col">
      <div className="flex items-baseline gap-1">
        {prefix && (
          <span className="font-display text-3xl font-light text-gold">{prefix}</span>
        )}
        <span className="font-display text-5xl md:text-6xl font-light text-shimmer counter-number">
          {display}
        </span>
        {suffix && (
          <span className="font-display text-2xl font-light text-gold ml-1">{suffix}</span>
        )}
      </div>
      <span className="font-sans text-sm font-medium text-ivory/70 mt-2 uppercase tracking-widest">
        {label}
      </span>
      {sublabel && (
        <span className="font-sans text-xs text-ivory/30 mt-1">{sublabel}</span>
      )}
    </div>
  );
}
