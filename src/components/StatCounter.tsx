"use client";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

export function StatCounter({
  value,
  suffix = "",
  label,
}: {
  value: number;
  suffix?: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { duration: 1.8, bounce: 0 });
  const display = useTransform(spring, (v) => Math.round(v).toString());
  useEffect(() => {
    if (inView) mv.set(value);
  }, [inView, value, mv]);
  return (
    <div ref={ref} className="text-center">
      <div className="flex items-baseline justify-center font-display text-5xl text-gold md:text-6xl">
        <motion.span>{display}</motion.span>
        <span>{suffix}</span>
      </div>
      <div className="mt-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/70">
        {label}
      </div>
    </div>
  );
}
