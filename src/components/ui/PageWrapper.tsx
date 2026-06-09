import AnimatedBackground from "./AnimatedBackground";
import type { ReactNode } from "react";

interface PageWrapperProps {
  children: ReactNode;
  variant?: "subtle" | "full";
  className?: string;
}

/** Wraps page content with animated background — use on every inner page section */
export default function PageWrapper({
  children,
  variant = "subtle",
  className = "",
}: PageWrapperProps) {
  return (
    <section className={`relative ${className}`}>
      <AnimatedBackground variant={variant} />
      <div className="relative">{children}</div>
    </section>
  );
}
