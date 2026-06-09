interface TechBadgeProps {
  children: string;
}

export default function TechBadge({ children }: TechBadgeProps) {
  return (
    <span className="rounded-md border border-border bg-background/50 px-2.5 py-1 text-xs font-medium text-muted transition-colors duration-200 hover:border-accent/30 hover:text-foreground">
      {children}
    </span>
  );
}
