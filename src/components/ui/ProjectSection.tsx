import { motion } from "motion/react";
import type { ProjectItem } from "../../data/portfolio";
import { fadeUp, transition, viewportOnce } from "../../lib/motion";
import EmptyState from "./EmptyState";
import ProjectCard from "./ProjectCard";
import SectionTitle from "./SectionTitle";

interface ProjectSectionProps {
  eyebrow: string;
  title: string;
  description: string;
  projects: ProjectItem[];
  accent?: "blue" | "violet";
  emptyTitle?: string;
  emptyMessage?: string;
}

export default function ProjectSection({
  eyebrow,
  title,
  description,
  projects,
  accent = "blue",
  emptyTitle = "No projects yet",
  emptyMessage = "Projects will appear here once added.",
}: ProjectSectionProps) {
  const accentClass = accent === "violet" ? "from-highlight to-highlight-light" : "from-accent to-accent-light";
  const dotClass = accent === "violet" ? "bg-highlight" : "bg-accent";

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeUp}
      transition={transition.default}
      className="relative"
    >
      <div className="mb-10 flex items-start gap-4">
        <motion.div
          className={`mt-2 h-12 w-1 rounded-full bg-gradient-to-b ${accentClass}`}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="flex-1">
          <SectionTitle eyebrow={eyebrow} title={title} description={description} />
        </div>
        <motion.span
          className={`hidden h-2 w-2 rounded-full sm:block ${dotClass}`}
          animate={{ scale: [1, 1.4, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>

      {projects.length > 0 ? (
        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} accent={accent} />
          ))}
        </div>
      ) : (
        <EmptyState title={emptyTitle} message={emptyMessage} />
      )}
    </motion.section>
  );
}
