import { GateDemo } from "./gate-demo";
import { CopyCommand } from "./copy-command";
import { Headline } from "./ui";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section id="top" className="pb-20 pt-16 sm:pb-24 sm:pt-24">
      <div className="container-content">
        <div className="animate-fade-up text-center">
          <Headline
            as="h1"
            lead="Bad config never gets"
            accent="past the gate."
            breakBefore
            className="mx-auto max-w-[880px] text-[clamp(48px,7.5vw,96px)] text-ink"
          />
          <p className="mx-auto mt-7 max-w-[620px] text-lg leading-relaxed text-ink-soft sm:text-xl">
            Type-safe environment variables for TypeScript. Validated once, at boot, and nothing bad gets
            through. Edit the values below and watch.
          </p>
        </div>

        <div className="mt-14 animate-fade-up [animation-delay:120ms] sm:mt-16">
          <GateDemo />
          <p className="mx-auto mt-5 max-w-2xl text-center text-sm leading-relaxed text-ink-muted">
            Without prahari, these values reach your code as plain strings, and the mistake surfaces hours
            later in production.
          </p>
        </div>

        <div className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row">
          <CopyCommand command={site.install} />
          <a
            href={`${site.repo}#readme`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-base text-accent hover:underline"
          >
            Read the docs on GitHub →
          </a>
        </div>
      </div>
    </section>
  );
}
