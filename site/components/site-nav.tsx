import Link from "next/link";
import { Wordmark } from "./logo";
import { site } from "@/lib/site";

const links = [
  { href: "#compare", label: "Why prahari" },
  { href: "#cli", label: "CLI" },
  { href: "#schema", label: "Validators" },
];

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ground/85 backdrop-blur-md">
      <nav className="container-content flex min-h-[64px] items-center justify-between gap-4">
        <Link href="#top" aria-label="prahari home" className="rounded-md">
          <Wordmark />
        </Link>

        <div className="flex items-center gap-6 text-sm sm:gap-7">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="hidden text-ink-soft transition-colors hover:text-ink md:inline"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href={site.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink-soft transition-colors hover:text-ink"
          >
            GitHub
          </Link>
          <span className="hidden font-mono text-[13px] text-ink-muted sm:inline">v{site.version}</span>
        </div>
      </nav>
    </header>
  );
}
