import { BarChart3, Code2 } from "lucide-react";
import { motion } from "motion/react";
import AnimatedCounter from "./AnimatedCounter";
import { stats } from "../../data/portfolio";
import { slideInRight, transition } from "../../lib/motion";

export default function HeroHighlightPanel() {
  return (
    <motion.aside
      initial="hidden"
      animate="visible"
      variants={slideInRight}
      transition={{ ...transition.slow, delay: 0.2 }}
      className="card card-glow flex h-full flex-col overflow-hidden p-0"
    >
      <div className="border-b border-border bg-gradient-to-br from-accent/10 via-surface to-surface p-6 sm:p-7">
        <div className="flex items-start gap-4">
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="shrink-0 rounded-xl border border-border bg-background/50 p-3.5"
          >
            <BarChart3 className="text-accent-light" size={26} />
          </motion.div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">Current role</p>
            <p className="font-display mt-2 text-lg font-semibold leading-snug text-foreground sm:text-xl">
              Business Intelligence Analyst
            </p>
            <p className="mt-1.5 text-sm font-medium text-accent-light">London Stock Exchange Group</p>
            <p className="mt-3 text-sm leading-6 text-muted">
              Designing dashboards, automations, and data-driven solutions for KYC operations.
            </p>
          </div>
        </div>
      </div>

      <div className="border-b border-border p-6 sm:p-7">
        <div className="flex items-center gap-4">
          <div className="rounded-xl border border-border bg-background/50 p-3">
            <Code2 className="text-highlight-light" size={20} />
          </div>
          <div>
            <p className="font-display text-base font-semibold text-foreground">Software Engineering</p>
            <p className="mt-1 text-sm text-muted">SLIIT graduate awaiting final results</p>
          </div>
        </div>
      </div>

      <div className="grid flex-1 grid-cols-1 gap-px bg-border sm:grid-cols-2">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 + i * 0.08, duration: 0.5 }}
            className="relative flex flex-col justify-center overflow-hidden bg-surface-elevated p-5 sm:p-6"
          >
            <motion.div
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
            />
            <p className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
              <AnimatedCounter value={stat.value} />
            </p>
            <p className="mt-2 text-xs leading-5 text-muted sm:text-sm">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </motion.aside>
  );
}
