import {
  Blocks,
  Cloud,
  Code2,
  Database,
  Layout,
  Server,
  type LucideIcon,
} from "lucide-react";
import { motion } from "motion/react";
import AnimatedSection, { AnimatedItem } from "./AnimatedSection";
import SectionTitle from "./SectionTitle";
import { skillGroups } from "../../data/portfolio";

const groupMeta: Record<string, { icon: LucideIcon; accent: string; glow: string }> = {
  Programming: { icon: Code2, accent: "from-accent/30 to-accent/5", glow: "bg-accent/10" },
  Frontend: { icon: Layout, accent: "from-highlight/30 to-highlight/5", glow: "bg-highlight/10" },
  "Backend & APIs": { icon: Server, accent: "from-cyan-500/25 to-cyan-500/5", glow: "bg-cyan-500/10" },
  "Data & Databases": { icon: Database, accent: "from-emerald-500/25 to-emerald-500/5", glow: "bg-emerald-500/10" },
  "Cloud, DevOps & Tools": { icon: Cloud, accent: "from-indigo-500/25 to-indigo-500/5", glow: "bg-indigo-500/10" },
  "Microsoft Power Platform": { icon: Blocks, accent: "from-amber-500/25 to-amber-500/5", glow: "bg-amber-500/10" },
};

const defaultMeta = { icon: Code2, accent: "from-accent/30 to-accent/5", glow: "bg-accent/10" };

export default function SkillToolkit() {
  return (
    <div>
      <SectionTitle
        eyebrow="Technical toolkit"
        title="Skills developed through study, projects, and work"
        description="Grouped skills to help recruiters and hiring managers understand where each technology fits."
      />

      <AnimatedSection stagger className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {skillGroups.map((group, i) => {
          const meta = groupMeta[group.title] ?? defaultMeta;
          const Icon = meta.icon;

          return (
            <AnimatedItem key={group.title}>
              <motion.article
                whileHover={{ y: -4 }}
                className="card card-glow group relative flex h-full flex-col overflow-hidden"
              >
                <div className={`h-1.5 w-full bg-gradient-to-r ${meta.accent}`} />

                <div className="relative flex flex-1 flex-col p-6">
                  <motion.div
                    className={`absolute -right-6 -top-6 h-24 w-24 rounded-full blur-2xl ${meta.glow}`}
                    animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
                    transition={{ duration: 4, delay: i * 0.3, repeat: Infinity }}
                  />

                  <div className="relative flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl border border-border bg-background/60 p-2.5 transition-colors duration-300 group-hover:border-accent/30">
                        <Icon className="text-accent-light" size={18} />
                      </div>
                      <div>
                        <h3 className="font-display font-semibold text-foreground">{group.title}</h3>
                        <p className="mt-0.5 text-xs text-muted">{group.skills.length} technologies</p>
                      </div>
                    </div>
                    <span className="rounded-md border border-border bg-background/40 px-2 py-0.5 font-display text-xs font-semibold text-accent-light">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="relative mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill, si) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: si * 0.03 }}
                        whileHover={{ scale: 1.04 }}
                        className="skill-pill cursor-default"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>

                  <motion.div
                    className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.05 }}
                  />
                </div>
              </motion.article>
            </AnimatedItem>
          );
        })}
      </AnimatedSection>
    </div>
  );
}
