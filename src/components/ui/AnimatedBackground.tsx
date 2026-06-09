import { motion } from "motion/react";

const lines = [
  { top: "12%", width: "35%", delay: 0, duration: 14 },
  { top: "28%", width: "55%", delay: 2, duration: 18 },
  { top: "45%", width: "25%", delay: 1, duration: 12 },
  { top: "62%", width: "45%", delay: 3, duration: 16 },
  { top: "78%", width: "30%", delay: 0.5, duration: 20 },
  { top: "88%", width: "60%", delay: 4, duration: 15 },
];

const verticalLines = [
  { left: "8%", delay: 0, duration: 22 },
  { left: "22%", delay: 3, duration: 18 },
  { left: "75%", delay: 1.5, duration: 20 },
  { left: "92%", delay: 5, duration: 16 },
];

export default function AnimatedBackground({ variant = "hero" }: { variant?: "hero" | "subtle" | "full" }) {
  const opacity = variant === "subtle" ? 0.35 : variant === "full" ? 0.7 : 0.55;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Moving horizontal lines */}
      {lines.map((line, i) => (
        <motion.div
          key={`h-${i}`}
          className="absolute left-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent"
          style={{ top: line.top, width: line.width, opacity }}
          initial={{ x: "-100%", opacity: 0 }}
          animate={{ x: ["-100%", "120vw"], opacity: [0, 0.8, 0.8, 0] }}
          transition={{
            duration: line.duration,
            delay: line.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      {/* Moving vertical lines */}
      {verticalLines.map((line, i) => (
        <motion.div
          key={`v-${i}`}
          className="absolute top-0 w-px bg-gradient-to-b from-transparent via-highlight/40 to-transparent"
          style={{ left: line.left, height: "40%", opacity: opacity * 0.8 }}
          initial={{ y: "-100%" }}
          animate={{ y: ["-100%", "120vh"] }}
          transition={{
            duration: line.duration,
            delay: line.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      {/* Animated grid */}
      <div
        className="absolute inset-0"
        style={{
          opacity: opacity * 0.4,
          backgroundImage: `
            linear-gradient(rgba(29, 78, 216, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(29, 78, 216, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 40%, black, transparent)",
        }}
      />

      {/* Scan pulse */}
      <motion.div
        className="absolute inset-x-0 h-32 bg-gradient-to-b from-accent/5 via-highlight/10 to-transparent"
        initial={{ top: "-10%" }}
        animate={{ top: ["-10%", "110%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        style={{ opacity: opacity * 0.6 }}
      />

      {/* Corner brackets */}
      {[
        "top-8 left-8 border-t border-l",
        "top-8 right-8 border-t border-r",
        "bottom-8 left-8 border-b border-l",
        "bottom-8 right-8 border-b border-r",
      ].map((position, i) => (
        <motion.div
          key={position}
          className={`absolute h-12 w-12 border-accent/30 ${position}`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: [0.2, 0.6, 0.2], scale: [0.8, 1, 0.8] }}
          transition={{ duration: 4, delay: i * 0.5, repeat: Infinity }}
        />
      ))}

      {/* Floating dots */}
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={`dot-${i}`}
          className="absolute h-1 w-1 rounded-full bg-accent-light/60"
          style={{
            left: `${15 + i * 14}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 3 + i * 0.5,
            delay: i * 0.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
