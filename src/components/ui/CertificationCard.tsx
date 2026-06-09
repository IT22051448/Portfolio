import { Award, Calendar, Download, GraduationCap } from "lucide-react";
import { motion } from "motion/react";
import type { CertificationItem } from "../../data/portfolio";
import { fadeUp, transition } from "../../lib/motion";

export default function CertificationCard({
  certification,
  index = 0,
  accent = "blue",
}: {
  certification: CertificationItem;
  index?: number;
  accent?: "blue" | "violet";
}) {
  const isImage = /\.(jpg|jpeg|png|webp)$/i.test(certification.certificateFile);
  const accentBorder = accent === "violet" ? "hover:border-highlight/30" : "hover:border-accent/30";
  const accentIcon = accent === "violet" ? "text-highlight-light" : "text-accent-light";
  const btnClass =
    accent === "violet"
      ? "bg-highlight hover:bg-highlight-hover"
      : "bg-accent hover:bg-accent-hover";

  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      variants={fadeUp}
      transition={{ ...transition.default, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className={`card card-glow group flex h-full flex-col overflow-hidden ${accentBorder}`}
    >
      {isImage && (
        <div className="relative h-44 overflow-hidden border-b border-border bg-surface">
          <img
            src={certification.certificateFile}
            alt={`${certification.title} certificate`}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-elevated/80 to-transparent" />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start gap-3">
          <div className="rounded-lg border border-border bg-background/50 p-2.5">
            {accent === "violet" ? (
              <Award className={accentIcon} size={18} />
            ) : (
              <GraduationCap className={accentIcon} size={18} />
            )}
          </div>
          <div className="flex-1">
            <h3 className="font-display text-lg font-semibold text-foreground">{certification.title}</h3>
            <p className="mt-1 text-sm text-muted">{certification.provider}</p>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 text-sm text-muted">
          <Calendar size={14} className="shrink-0 text-accent-light" />
          <span>Completed: {certification.completed}</span>
        </div>

        <a
          href={certification.certificateFile}
          download={certification.certificateName}
          className={`focus-ring mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-white transition-all duration-300 ${btnClass}`}
        >
          <Download size={16} />
          Download certificate
        </a>
      </div>
    </motion.article>
  );
}
