import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { CertificationItem } from "../../data/portfolio";
import { fadeUp, transition } from "../../lib/motion";
import CertificationCard from "./CertificationCard";

type Tab = "soft" | "technical";

interface CertificationTabsProps {
  softSkills: CertificationItem[];
  technicalSkills: CertificationItem[];
}

const tabs: { id: Tab; label: string; description: string }[] = [
  {
    id: "soft",
    label: "Soft Skills",
    description:
      "Professional development certifications focused on communication, leadership, and interpersonal skills.",
  },
  {
    id: "technical",
    label: "Technical Skills",
    description:
      "Industry certifications validating technical expertise in data visualisation, business intelligence, and related tools.",
  },
];

export default function CertificationTabs({ softSkills, technicalSkills }: CertificationTabsProps) {
  const [active, setActive] = useState<Tab>("soft");
  const certifications = active === "soft" ? softSkills : technicalSkills;
  const accent = active === "soft" ? "blue" : "violet";

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative inline-flex rounded-xl border border-border bg-surface p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActive(tab.id)}
              className={`focus-ring relative rounded-lg px-5 py-2.5 text-sm font-medium transition-colors duration-300 ${
                active === tab.id ? "text-foreground" : "text-muted hover:text-foreground"
              }`}
            >
              {active === tab.id && (
                <motion.span
                  layoutId="cert-tab-indicator"
                  className={`absolute inset-0 rounded-lg ${
                    tab.id === "soft" ? "bg-accent/20" : "bg-highlight/20"
                  }`}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
              <span className="relative">{tab.label}</span>
            </button>
          ))}
        </div>

        <motion.p
          key={active}
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          className="max-w-xl text-sm text-muted"
        >
          {tabs.find((t) => t.id === active)?.description}
        </motion.p>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial="hidden"
          animate="visible"
          exit={{ opacity: 0, y: -12 }}
          variants={fadeUp}
          transition={transition.default}
          className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
        >
          {certifications.map((cert, i) => (
            <CertificationCard key={cert.title} certification={cert} index={i} accent={accent} />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
