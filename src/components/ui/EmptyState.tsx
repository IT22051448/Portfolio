import { FolderOpen } from "lucide-react";
import { motion } from "motion/react";
import { fadeUp, transition } from "../../lib/motion";

interface EmptyStateProps {
  title: string;
  message: string;
}

export default function EmptyState({ title, message }: EmptyStateProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      transition={transition.default}
      className="card relative overflow-hidden p-12 text-center"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-highlight/5 via-transparent to-accent/5" />
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-background/50"
      >
        <FolderOpen className="text-muted" size={28} />
      </motion.div>
      <h3 className="font-display relative mt-5 text-lg font-semibold text-foreground">{title}</h3>
      <p className="relative mx-auto mt-2 max-w-sm text-sm leading-7 text-muted">{message}</p>

      {/* Decorative animated lines */}
      <motion.div
        className="absolute left-8 top-1/2 h-px w-16 bg-gradient-to-r from-transparent to-highlight/40"
        animate={{ scaleX: [0, 1, 0], opacity: [0, 0.6, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <motion.div
        className="absolute right-8 top-1/2 h-px w-16 bg-gradient-to-l from-transparent to-accent/40"
        animate={{ scaleX: [0, 1, 0], opacity: [0, 0.6, 0] }}
        transition={{ duration: 3, delay: 1.5, repeat: Infinity }}
      />
    </motion.div>
  );
}
