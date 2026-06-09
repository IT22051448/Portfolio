import { BriefcaseBusiness, Code2, Mail } from "lucide-react";
import { motion } from "motion/react";
import { profile } from "../../data/portfolio";
import { fadeUp, transition, viewportOnce } from "../../lib/motion";

const socialLinks = [
  { label: "GitHub", href: profile.github, icon: Code2 },
  { label: "LinkedIn", href: profile.linkedin, icon: BriefcaseBusiness },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/30">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={fadeUp}
        transition={transition.default}
        className="container-bleed flex flex-col items-center gap-6 py-10 sm:flex-row sm:justify-between"
      >
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-foreground">{profile.name}</p>
          <p className="mt-1 text-xs text-muted">
            © {year} · Software Engineer & BI Analyst
          </p>
        </div>

        <div className="flex items-center gap-2">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              aria-label={label}
              className="focus-ring rounded-lg border border-border p-2.5 text-muted transition-all duration-300 hover:border-accent/30 hover:text-accent-light"
            >
              <Icon size={17} />
            </a>
          ))}
        </div>
      </motion.div>
    </footer>
  );
}
