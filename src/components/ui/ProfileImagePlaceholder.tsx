import { Camera, User } from "lucide-react";
import { motion } from "motion/react";
import { profile } from "../../data/portfolio";
import { scaleIn, transition } from "../../lib/motion";

export default function ProfileImagePlaceholder() {
  const hasImage = Boolean(profile.image);

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={scaleIn}
      transition={{ ...transition.slow, delay: 0.2 }}
      className="relative mx-auto w-full max-w-[200px] sm:max-w-[220px] lg:mx-0 lg:max-w-[240px]"
    >
      <div className="absolute -inset-4 bg-gradient-to-br from-accent/15 via-highlight/8 to-transparent blur-2xl" />

      <div className="profile-ring relative">
        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-border bg-surface">
          {hasImage ? (
            <img
              src={profile.image}
              alt={profile.name}
              className="h-full w-full object-cover object-[center_18%]"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-surface-elevated via-navy to-background p-6">
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="flex h-16 w-16 items-center justify-center rounded-full border border-border bg-background/60"
              >
                <User className="text-muted" size={32} />
              </motion.div>
              <p className="font-display text-xs font-medium text-foreground/80">Your photo here</p>
              <p className="flex items-center gap-1 text-[10px] text-muted">
                <Camera size={10} />
                Add in portfolio.ts
              </p>
            </div>
          )}

          <motion.div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
            initial={{ x: "-100%" }}
            animate={{ x: "200%" }}
            transition={{ duration: 3, repeat: Infinity, repeatDelay: 5, ease: "easeInOut" }}
          />
        </div>
      </div>

      <motion.span
        className="absolute -left-2 -top-2 h-6 w-6 border-l-2 border-t-2 border-accent-light/50"
        animate={{ opacity: [0.3, 0.9, 0.3] }}
        transition={{ duration: 2.5, repeat: Infinity }}
      />
      <motion.span
        className="absolute -bottom-2 -right-2 h-6 w-6 border-b-2 border-r-2 border-highlight/50"
        animate={{ opacity: [0.3, 0.9, 0.3] }}
        transition={{ duration: 2.5, delay: 1.2, repeat: Infinity }}
      />

    </motion.div>
  );
}
