import { ArrowLeft } from "lucide-react";
import { motion } from "motion/react";
import AnimatedBackground from "../components/ui/AnimatedBackground";
import { ButtonLink } from "../components/ui/Button";
import { fadeUp, transition } from "../lib/motion";

export default function NotFoundPage() {
  return (
    <section className="relative grid min-h-[75vh] place-items-center py-24">
      <AnimatedBackground variant="subtle" />
      <div className="container-main relative text-center">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={transition.slow}>
          <motion.p
            className="font-display text-8xl font-semibold text-accent/30 sm:text-9xl"
            animate={{ opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            404
          </motion.p>
          <h1 className="font-display mt-4 text-3xl font-semibold text-foreground sm:text-4xl">Page not found</h1>
          <p className="mx-auto mt-3 max-w-md text-muted">
            The page you requested does not exist or may have been moved.
          </p>
          <ButtonLink to="/" variant="primary" className="mt-8">
            <ArrowLeft size={16} /> Return home
          </ButtonLink>
        </motion.div>
      </div>
    </section>
  );
}
