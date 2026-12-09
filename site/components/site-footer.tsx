import Link from "next/link";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line py-8">
      <div className="container-content flex flex-col gap-3 text-[13px] text-ink-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          {site.name} v{site.version} · MIT License
        </p>
        <div className="flex flex-wrap gap-6">
          <Link href={site.repo} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
            GitHub
          </Link>
          <Link href={site.npm} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
            npm
          </Link>
          <Link href={`${site.repo}#readme`} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
            Docs
          </Link>
          <span>Built by Kripa Sindhu</span>
        </div>
      </div>
    </footer>
  );
}
