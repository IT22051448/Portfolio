import { type ReactNode } from "react";
import { Link, type LinkProps } from "react-router";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-white shadow-lg shadow-accent/20 hover:bg-accent-hover hover:shadow-accent/30",
  secondary:
    "bg-surface-elevated text-foreground border border-border hover:border-accent/40 hover:bg-surface-hover",
  ghost: "text-muted hover:text-foreground hover:bg-surface-elevated/60",
  outline:
    "border border-border text-foreground hover:border-accent/50 hover:text-accent-light bg-transparent",
};

const base =
  "focus-ring inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-all duration-300";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
}

export function ButtonLink({
  variant = "primary",
  children,
  className = "",
  ...props
}: ButtonBaseProps & LinkProps) {
  return (
    <Link className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </Link>
  );
}

export function ButtonAnchor({
  variant = "primary",
  children,
  className = "",
  href,
  ...props
}: ButtonBaseProps & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} href={href} {...props}>
      {children}
    </a>
  );
}

export function Button({
  variant = "primary",
  children,
  className = "",
  ...props
}: ButtonBaseProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
