import { motion, useInView, useSpring, useTransform } from "motion/react";
import { useEffect, useRef } from "react";

interface AnimatedCounterProps {
  value: string;
  className?: string;
}

function parseValue(raw: string): { number: number; prefix: string; suffix: string; decimals: number } {
  const match = raw.match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
  if (!match) return { number: 0, prefix: "", suffix: raw, decimals: 0 };

  const [, prefix, num, suffix] = match;
  const decimals = num.includes(".") ? num.split(".")[1].length : 0;
  return { number: parseFloat(num), prefix, suffix, decimals };
}

export default function AnimatedCounter({ value, className = "" }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const { number, prefix, suffix, decimals } = parseValue(value);

  const spring = useSpring(0, { stiffness: 60, damping: 20 });
  const display = useTransform(spring, (current) => {
    if (decimals > 0) return `${prefix}${current.toFixed(decimals)}${suffix}`;
    return `${prefix}${Math.round(current)}${suffix}`;
  });

  useEffect(() => {
    if (inView) spring.set(number);
  }, [inView, number, spring]);

  return (
    <motion.span ref={ref} className={className}>
      {display}
    </motion.span>
  );
}
