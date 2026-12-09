/**
 * The torana mark — the gateway arch where the prahari (प्रहरी) stands guard.
 * Two pillars and a curved lintel are the schema; the dot is config passing
 * through. One stroke weight on a 32-unit grid, so it holds at 16px.
 */
export function Logo({
  className = "h-7 w-7",
  ink = "currentColor",
  dot = "#0E7490",
}: {
  className?: string;
  ink?: string;
  dot?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      stroke={ink}
      strokeWidth={2.25}
      strokeLinecap="round"
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M3 9.5C10 6.5 22 6.5 29 9.5" />
      <path d="M8 13.5H24" />
      <path d="M9 8V28M23 8V28" />
      <circle cx="16" cy="21" r="2.25" fill={dot} stroke="none" />
    </svg>
  );
}

export function Wordmark({ withName = true }: { withName?: boolean }) {
  return (
    <span className="flex items-center gap-2.5 text-ink">
      <Logo />
      <span className="font-serif text-[26px] leading-none">prahari</span>
      {withName && (
        <span className="font-deva text-sm text-ink-muted" lang="hi">
          प्रहरी
        </span>
      )}
    </span>
  );
}
