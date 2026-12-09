"use client";

import { useState } from "react";

export function CopyCommand({
  command,
  className = "",
}: {
  command: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable — no-op */
    }
  }

  return (
    <div
      className={`inline-flex items-center gap-4 rounded-full border border-line bg-surface-raised py-1.5 pl-6 pr-1.5 font-mono text-[15px] ${className}`}
    >
      <code className="text-ink">{command}</code>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Copied" : `Copy “${command}”`}
        className="min-h-[44px] min-w-[84px] rounded-full bg-ink px-5 font-sans text-sm font-medium text-ground transition-colors hover:bg-ink-soft"
      >
        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}
