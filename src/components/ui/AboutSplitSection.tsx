import { motion } from "motion/react";
import { fadeUp, transition, viewportOnce } from "../../lib/motion";

interface AboutSplitSectionProps {
  eyebrow: string;
  title: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  imageScale?: number;
  imageWidth?: string;
  imageHeight?: string;
  content: string[];
  reversed?: boolean;
}

export default function AboutSplitSection({
  eyebrow,
  title,
  image,
  imageAlt,
  imagePosition = "center 20%",
  imageScale = 0.85,
  imageWidth = "300px",
  imageHeight = "360px",
  content,
  reversed = false,
}: AboutSplitSectionProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeUp}
      transition={transition.default}
      className={`grid items-stretch gap-8 lg:gap-10 xl:grid-cols-[auto_1fr] ${
        reversed ? "xl:[&>*:first-child]:order-2 xl:[&>*:first-child]:justify-self-end" : ""
      }`}
    >
      <motion.div
        whileHover={{ y: -3 }}
        className={`card card-glow relative shrink-0 overflow-hidden p-0 ${
          reversed ? "xl:ml-auto" : "mx-auto xl:mx-0"
        }`}
        style={{ width: imageWidth, maxWidth: "100%" }}
      >
        <div className="relative overflow-hidden bg-surface" style={{ height: imageHeight }}>
          <img
            src={image}
            alt={imageAlt}
            className="h-full w-full object-cover transition-transform duration-700"
            style={{
              objectPosition: imagePosition,
              transform: `scale(${imageScale})`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
          <motion.div
            className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent"
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          />
        </div>
      </motion.div>

      <div className="card card-glow skill-card-scan relative flex flex-col p-8 sm:p-10">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="font-display mt-3 text-2xl font-semibold text-foreground sm:text-3xl">{title}</h2>
        <div className="mt-6 flex-1 space-y-5">
          {content.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="leading-8 text-muted lg:text-base lg:leading-8">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
