import { Headline } from "./ui";

export function SectionCli() {
  return (
    <section id="cli" className="scroll-mt-16 bg-night py-24 text-night-text sm:py-32">
      <div className="container-content flex flex-wrap items-center gap-14">
        <div className="min-w-0 flex-[1_1_380px]">
          <p className="font-mono text-[13px] uppercase tracking-[0.08em] text-night-muted">prahari sync</p>
          <Headline
            lead="Your .env.example can"
            accent="never lie again."
            accentClassName="text-accent-bright"
            className="mt-4 text-[clamp(40px,5vw,60px)]"
          />
          <p className="mt-6 text-lg leading-relaxed text-night-muted">
            Add one line to CI. When someone adds a variable to the schema and forgets the template, the
            build fails instead of the next person&rsquo;s afternoon.
          </p>
        </div>

        <figure className="min-w-0 flex-[1_1_460px] rounded-2xl border border-night-line bg-night-deep p-7 sm:p-8">
          <figcaption className="sr-only">Output of prahari sync when .env.example has drifted</figcaption>
          <pre className="overflow-x-auto font-mono text-sm leading-[1.8]">
            <span className="text-night-muted">$</span> prahari sync{"\n"}
            <span className="text-fail-bright">✗</span> .env.example has drifted from your schema:{"\n\n"}
            {"  "}
            <span className="text-pass-bright">+</span> DB_URL{"   "}
            <span className="text-night-muted">in schema, missing from file</span>
            {"\n  "}
            <span className="text-fail-bright">-</span> OLD_KEY{"  "}
            <span className="text-night-muted">in file, not in schema</span>
            {"\n\n"}
            <span className="text-night-muted">Run `prahari example` to regenerate.</span>
            {"\n"}
            <span className="text-night-muted">exit 1</span>
          </pre>
        </figure>
      </div>
    </section>
  );
}
