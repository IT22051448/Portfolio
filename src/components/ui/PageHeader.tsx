import { motion } from "motion/react";
import AnimatedBackground from "./AnimatedBackground";
import { fadeUp, transition } from "../../lib/motion";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
}

export default function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-surface/40">
      <AnimatedBackground variant="subtle" />
      <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-highlight/3 to-transparent" />
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        transition={transition.slow}
        className="container-bleed relative py-16 sm:py-20 lg:py-24"
      >
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          {eyebrow}
        </motion.p>
        <h1 className="font-display mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">{description}</p>
        <motion.div
          className="mt-8 h-px max-w-xs bg-gradient-to-r from-accent via-highlight to-transparent"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "left" }}
        />
      </motion.div>
    </section>
  );
}
