import { Headline } from "./ui";

const stats = [
  { n: "0", label: "runtime dependencies" },
  { n: "97%", label: "coverage floor, enforced in CI" },
  { n: "5", label: "test layers, types included" },
  { n: "18+", label: "Node, ESM and CJS" },
];

const libs = ["Built-in", "Zod", "Valibot", "ArkType"];

const kw = "text-[#9A3412]";
const str = "text-pass";
const num = "text-[#1D4ED8]";

export function SectionSchema() {
  return (
    <section id="schema" className="scroll-mt-16 py-24 sm:py-32">
      <div className="container-content">
        <div className="flex flex-wrap items-center gap-14">
          <figure className="min-w-0 flex-[1_1_480px] rounded-2xl border border-line bg-surface-raised p-7 sm:p-8">
            <figcaption className="sr-only">An env.ts schema written with prahari</figcaption>
            <pre className="overflow-x-auto font-mono text-sm leading-[1.8] text-ink">
              <span className="text-ink-muted">{"// env.ts"}</span>
              {"\n"}
              <span className={kw}>import</span> {"{ defineEnv, str, port, url, oneOf } "}
              <span className={kw}>from</span> <span className={str}>&quot;prahari&quot;</span>;{"\n\n"}
              <span className={kw}>export const</span> env = defineEnv({"{"}
              {"\n  "}DATABASE_URL: url(),{"\n  "}PORT: port().default(<span className={num}>3000</span>),
              {"\n  "}STRIPE_KEY: str().secret().startsWith(<span className={str}>&quot;sk_&quot;</span>),
              {"\n  "}NODE_ENV: oneOf([<span className={str}>&quot;development&quot;</span>,{" "}
              <span className={str}>&quot;production&quot;</span>, <span className={str}>&quot;test&quot;</span>]),
              {"\n"}
              {"});"}
              {"\n\n"}
              env.PORT; <span className="text-ink-muted">{"// number"}</span>
            </pre>
          </figure>

          <div className="min-w-0 flex-[1_1_340px]">
            <Headline
              lead="One schema."
              accent="Your choice of validator."
              className="text-[clamp(36px,4.5vw,52px)] text-ink"
            />
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              Eleven built-in validators with zero dependencies, or any Standard Schema library you already
              use.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2 text-sm" aria-label="Supported validators">
              {libs.map((l) => (
                <li key={l} className="rounded-full border border-line bg-surface-raised px-3.5 py-2 text-ink-soft">
                  {l}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <dl className="mt-24 grid grid-cols-2 gap-8 border-t border-line pt-12 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-serif text-[56px] leading-none text-ink">{s.n}</dd>
              <dd className="mt-2 text-[15px] text-ink-soft">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
