import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { ProjectItem } from "../../data/portfolio";
import { fadeUp, transition } from "../../lib/motion";
import EmptyState from "./EmptyState";
import ProjectCard from "./ProjectCard";

type Tab = "academic" | "personal";

interface ProjectTabsProps {
  academic: ProjectItem[];
  personal: ProjectItem[];
}

const tabs: { id: Tab; label: string; description: string }[] = [
  {
    id: "academic",
    label: "Academic Projects",
    description:
      "Software engineering projects completed during my degree at SLIIT — team-based and individual work across microservices, frontend development, and system design.",
  },
  {
    id: "personal",
    label: "Personal Projects",
    description:
      "Independent projects built outside of university — experiments, tools, and applications I develop in my own time.",
  },
];

export default function ProjectTabs({ academic, personal }: ProjectTabsProps) {
  const [active, setActive] = useState<Tab>("academic");
  const projects = active === "academic" ? academic : personal;
  const accent = active === "academic" ? "blue" : "violet";

  return (
    <div>
      {/* Tab buttons */}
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
                  layoutId="project-tab-indicator"
                  className={`absolute inset-0 rounded-lg ${
                    tab.id === "academic" ? "bg-accent/20" : "bg-highlight/20"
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

      {/* Tab content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial="hidden"
          animate="visible"
          exit={{ opacity: 0, y: -12 }}
          variants={fadeUp}
          transition={transition.default}
          className="mt-10"
        >
          {projects.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {projects.map((project, i) => (
                <ProjectCard key={project.name} project={project} index={i} accent={accent} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No personal projects yet"
              message="Personal projects will be added here soon. Check back later to see what I am building outside of university and work."
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
