import { Headline } from "./ui";

const rows: { what: string; typical: string; prahari: string; cli?: boolean }[] = [
  { what: "Typed values, validated at boot", typical: "Yes", prahari: "Yes" },
  { what: "Generate .env.example from the schema", typical: "No", prahari: "prahari example", cli: true },
  { what: "Fail CI when the template drifts", typical: "No", prahari: "prahari sync", cli: true },
  { what: "Check a live environment from the shell", typical: "No", prahari: "prahari doctor", cli: true },
  { what: "Document variables for your README", typical: "No", prahari: "prahari docs", cli: true },
];

export function SectionCompare() {
  return (
    <section id="compare" className="scroll-mt-16 border-t border-line py-24 sm:py-32">
      <div className="container-content max-w-[880px]">
        <Headline
          lead="Most libraries guard the app."
          accent="prahari guards the template too."
          breakBefore
          className="text-center text-[clamp(38px,5.5vw,64px)] text-ink"
        />
        <p className="mx-auto mt-6 max-w-[600px] text-center text-lg leading-relaxed text-ink-soft">
          Validating at boot is table stakes. The part that rots is your .env.example and the README table
          that describes it.
        </p>

        <div className="mt-14 overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="w-full min-w-[620px] border-collapse text-left text-base">
            <thead>
              <tr className="text-[13px] text-ink-muted">
                <th scope="col" className="border-b border-line px-6 py-4 font-medium">
                  <span className="sr-only">Capability</span>
                </th>
                <th scope="col" className="w-[190px] border-b border-line px-6 py-4 font-medium">
                  Typical env validator
                </th>
                <th scope="col" className="w-[200px] border-b border-line px-6 py-4 font-semibold text-ink">
                  prahari
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.what} className="border-b border-line-soft last:border-0">
                  <th scope="row" className="px-6 py-4 font-normal text-ink">
                    {r.what}
                  </th>
                  <td className={`px-6 py-4 ${r.typical === "Yes" ? "text-ink-soft" : "text-ink-muted"}`}>
                    {r.typical}
                  </td>
                  <td
                    className={`whitespace-nowrap px-6 py-4 font-semibold ${r.cli ? "font-mono text-[15px] text-accent" : "text-ink"}`}
                  >
                    {r.prahari}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
