import React from "react";

export type BadgeVariant = "primary" | "secondary" | "accent" | "neutral" | "outline";
export type BadgeSize = "sm" | "md";

export interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  primary: "bg-primary1-soft text-primary1 border border-primary1/15",
  secondary: "bg-primary2-soft text-primary2-dark border border-primary2/25",
  accent: "bg-accent1-soft text-accent1 border border-accent1/15",
  neutral: "bg-surface-sand text-ink border border-border-subtle",
  outline: "bg-transparent text-ink-muted border border-border-default",
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: "px-2.5 py-0.5 text-xs",
  md: "px-3 py-1 text-sm",
};

const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "primary",
  size = "sm",
  className = "",
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-semibold leading-tight whitespace-nowrap ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;
