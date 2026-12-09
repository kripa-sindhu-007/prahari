import { ButtonLink } from "./ui";
import { Logo } from "./logo";
import { site } from "@/lib/site";

export function SectionCta() {
  return (
    <section className="border-t border-line py-28 text-center sm:py-32">
      <div className="container-content">
        <Logo className="mx-auto h-[72px] w-[72px] text-ink" />
        <p className="mt-5 font-deva text-[40px] leading-tight text-accent" lang="hi">
          {site.devanagari}
        </p>
        <p className="mt-2 text-[15px] text-ink-muted">Hindi for &ldquo;the sentinel&rdquo;</p>
        <h2 className="mx-auto mt-8 max-w-[760px] font-serif text-[clamp(44px,6vw,76px)] font-normal leading-[1.02] text-ink">
          Put a sentinel on your config.
        </h2>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <ButtonLink href={site.repo} external>
            Star on GitHub
          </ButtonLink>
          <ButtonLink href={site.npm} external variant="outline">
            View on npm
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
