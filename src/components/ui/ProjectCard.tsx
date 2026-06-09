import { Code2, ExternalLink } from "lucide-react";
import { motion } from "motion/react";
import type { ProjectItem } from "../../data/portfolio";
import { fadeUp, transition } from "../../lib/motion";
import TechBadge from "./TechBadge";

const blueAccents = [
  "from-blue-900/40 to-navy",
  "from-indigo-900/30 to-navy",
  "from-slate-900/50 to-navy",
];

const violetAccents = [
  "from-violet-900/40 to-navy",
  "from-purple-900/30 to-navy",
  "from-indigo-900/40 to-navy",
];

export default function ProjectCard({
  project,
  index = 0,
  accent = "blue",
}: {
  project: ProjectItem;
  index?: number;
  accent?: "blue" | "violet";
}) {
  const palette = accent === "violet" ? violetAccents : blueAccents;
  const headerAccent = palette[index % palette.length];
  const glowColor =
    accent === "violet" ? "rgba(124,58,237,0.15)" : "rgba(29,78,216,0.15)";
  const liveBtnClass =
    accent === "violet"
      ? "bg-highlight hover:bg-highlight-hover"
      : "bg-accent hover:bg-accent-hover";

  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={fadeUp}
      transition={{ ...transition.default, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="card card-interactive group relative flex h-full flex-col overflow-hidden"
    >
      {/* Animated top border line on hover */}
      <motion.div
        className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${
          accent === "violet" ? "via-highlight" : "via-accent-light"
        } to-transparent`}
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.4 }}
      />

      <div className={`relative h-32 bg-gradient-to-br ${headerAccent} p-6`}>
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at 70% 30%, ${glowColor}, transparent 60%)`,
          }}
        />
        <motion.div
          className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent"
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
        <div className="relative flex items-start justify-between">
          <div>
            <p
              className={`text-xs font-medium uppercase tracking-wider ${
                accent === "violet" ? "text-highlight-light" : "text-accent-light"
              }`}
            >
              {project.type}
            </p>
            <h3 className="font-display mt-1 text-2xl font-semibold text-foreground">{project.name}</h3>
          </div>
          <span className="rounded-md border border-border bg-background/40 px-2.5 py-1 text-xs text-muted">
            {project.year}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="leading-7 text-muted">{project.description}</p>
        <p className="mt-3 text-sm leading-7 text-foreground/80">{project.contribution}</p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((technology) => (
            <TechBadge key={technology}>{technology}</TechBadge>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-2.5 pt-6">
          {project.repository && (
            <a
              href={project.repository}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center gap-2 rounded-lg border border-border px-3.5 py-2 text-sm font-medium text-muted transition-all duration-300 hover:border-accent/40 hover:text-foreground"
            >
              <Code2 size={16} /> Code
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className={`focus-ring inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium text-white transition-all duration-300 ${liveBtnClass}`}
            >
              <ExternalLink size={16} /> Live
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
