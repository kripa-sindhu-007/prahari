import Link from "next/link";
import type { ReactNode } from "react";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
  external?: boolean;
  className?: string;
}) {
  const base =
    "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-medium transition-colors";
  const styles =
    variant === "primary"
      ? "bg-ink text-ground hover:bg-ink-soft"
      : "border border-line-strong text-ink hover:border-ink-muted hover:bg-surface";
  const rel = external ? "noopener noreferrer" : undefined;
  const target = external ? "_blank" : undefined;
  return (
    <Link href={href} target={target} rel={rel} className={`${base} ${styles} ${className}`}>
      {children}
    </Link>
  );
}

/** Serif section headline with an italic, accent-coloured second phrase. */
export function Headline({
  as: Tag = "h2",
  lead,
  accent,
  className = "",
  accentClassName = "text-accent",
  breakBefore = false,
}: {
  as?: "h1" | "h2";
  lead: ReactNode;
  accent: ReactNode;
  className?: string;
  accentClassName?: string;
  breakBefore?: boolean;
}) {
  return (
    <Tag className={`font-serif font-normal leading-[1.04] tracking-[-0.015em] ${className}`}>
      {lead} {breakBefore && <br className="hidden sm:block" />}
      <em className={accentClassName}>{accent}</em>
    </Tag>
  );
}
