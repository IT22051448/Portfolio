import { motion, type HTMLMotionProps } from "motion/react";
import { fadeUp, staggerContainer, transition, viewportOnce } from "../../lib/motion";

interface AnimatedSectionProps extends HTMLMotionProps<"div"> {
  stagger?: boolean;
  delay?: number;
}

export default function AnimatedSection({
  stagger = false,
  delay = 0,
  children,
  className,
  ...props
}: AnimatedSectionProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={stagger ? staggerContainer : fadeUp}
      transition={{ ...transition.default, delay }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedItem({
  children,
  className,
  ...props
}: HTMLMotionProps<"div">) {
  return (
    <motion.div variants={fadeUp} transition={transition.default} className={className} {...props}>
      {children}
    </motion.div>
  );
}
