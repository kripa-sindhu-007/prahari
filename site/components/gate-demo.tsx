"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { Logo } from "./logo";

/**
 * The hero, as a working miniature of prahari: raw .env strings on the left,
 * the schema check in the middle (the gate), and what the app receives on the
 * right. The rules mirror prahari's real built-ins (url, port, str().secret(),
 * oneOf) including "empty string means unset" and defaults.
 */

type Key = "DATABASE_URL" | "PORT" | "STRIPE_KEY" | "NODE_ENV";
type Values = Record<Key, string>;

const BROKEN: Values = {
  DATABASE_URL: "",
  PORT: "99999",
  STRIPE_KEY: "pk_live_51H8xQ",
  NODE_ENV: "production",
};

const FIXED: Values = {
  DATABASE_URL: "postgres://localhost:5432/app",
  PORT: "3000",
  STRIPE_KEY: "sk_live_51H8xQ",
  NODE_ENV: "production",
};

const FIELDS: { key: Key; rule: string; type: string }[] = [
  { key: "DATABASE_URL", rule: "url()", type: "string" },
  { key: "PORT", rule: "port().default(3000)", type: "number" },
  { key: "STRIPE_KEY", rule: 'str().secret().startsWith("sk_")', type: "string" },
  { key: "NODE_ENV", rule: 'oneOf(["development", …])', type: "union" },
];

const NODE_ENVS = ["development", "production", "test"];

type Result = { ok: true; out: string; note: string } | { ok: false; reason: string };

function truncate(s: string, n = 22) {
  return s.length > n ? `${s.slice(0, n - 1)}…` : s;
}

function check(key: Key, raw: string): Result {
  const v = raw.trim();
  switch (key) {
    case "DATABASE_URL": {
      if (!v) return { ok: false, reason: "required, but not set" };
      try {
        new URL(v);
      } catch {
        return { ok: false, reason: "not a valid URL" };
      }
      return { ok: true, out: `"${truncate(v)}"`, note: "valid URL" };
    }
    case "PORT": {
      if (!v) return { ok: true, out: "3000", note: "not set, default used" };
      if (!/^\d+$/.test(v)) return { ok: false, reason: "not a number" };
      const n = Number(v);
      if (n < 1 || n > 65535) return { ok: false, reason: `must be 1–65535, got ${truncate(v, 10)}` };
      return { ok: true, out: String(n), note: "coerced to a number" };
    }
    case "STRIPE_KEY": {
      if (!v) return { ok: false, reason: "required, but not set" };
      if (!v.startsWith("sk_")) return { ok: false, reason: 'must start with "sk_" (shown as ***)' };
      return { ok: true, out: '"***"', note: "secret, masked in logs" };
    }
    case "NODE_ENV": {
      if (!v) return { ok: true, out: '"development"', note: "not set, default used" };
      if (!NODE_ENVS.includes(v)) return { ok: false, reason: "not one of the allowed values" };
      return { ok: true, out: `"${v}"`, note: "allowed value" };
    }
  }
}

const COLS = "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_minmax(0,0.9fr)]";

export function GateDemo() {
  const [values, setValues] = useState<Values>(BROKEN);
  const results = FIELDS.map((f) => ({ ...f, value: values[f.key], result: check(f.key, values[f.key]) }));
  const bad = results.filter((r) => !r.result.ok).length;
  const passed = bad === 0;
  const gate = passed ? "border-pass" : "border-fail";

  return (
    <div className="mx-auto max-w-xl overflow-hidden rounded-[20px] border border-line bg-ground-tint shadow-card lg:max-w-none">
      {/* Column headers (desktop) */}
      <div className={`hidden pt-2.5 lg:grid ${COLS}`}>
        <div className="flex flex-col gap-0.5 px-7 py-4 text-[13px]">
          <span className="font-semibold text-ink">1 · Your .env</span>
          <span className="text-ink-muted">raw strings from the outside world</span>
        </div>
        <div
          className={`relative z-10 -mt-2.5 flex items-center gap-3 rounded-t-[14px] border-x-2 ${gate} bg-night px-7 pb-4 pt-6 text-[13px] shadow-lift-top transition-colors`}
        >
          <Logo className="h-[26px] w-[26px] shrink-0" ink="#F6F2EA" dot="#5CC8DE" />
          <span className="flex flex-col gap-0.5">
            <span className="font-semibold text-night-text">2 · prahari, at boot</span>
            <span className="text-night-muted">checks each value against your schema</span>
          </span>
        </div>
        <div className="flex flex-col gap-0.5 px-7 py-4 text-[13px]">
          <span className="font-semibold text-ink">3 · Your app</span>
          <span className="text-ink-muted">receives typed values, or never starts</span>
        </div>
      </div>

      {/* Mobile: the three steps as one line */}
      <div className="flex items-center gap-2 bg-night px-5 py-3.5 text-[13px] text-night-text lg:hidden">
        <Logo className="h-5 w-5 shrink-0" ink="#F6F2EA" dot="#5CC8DE" />
        <span className="min-w-0">.env → prahari → your app</span>
      </div>

      <ul className="relative">
        {/* The lifted gate column, drawn once behind every row so its shadow is continuous. */}
        <li
          aria-hidden
          className={`pointer-events-none absolute inset-y-0 left-[31.25%] hidden w-[40.625%] border-x-2 bg-surface-raised shadow-lift transition-colors lg:block ${gate}`}
        />
        {results.map((r) => {
          const id = `env-${r.key}`;
          return (
            <li key={r.key} className={`grid grid-cols-[minmax(0,1fr)] border-t border-line lg:border-t-0 ${COLS}`}>
              <div className="flex flex-col gap-1.5 px-5 pb-2 pt-4 lg:border-t lg:border-line lg:px-7 lg:py-4">
                <label htmlFor={id} className="font-mono text-[13px] font-medium text-ink">
                  {r.key}
                </label>
                <input
                  id={id}
                  type="text"
                  spellCheck={false}
                  autoComplete="off"
                  placeholder="(not set)"
                  value={r.value}
                  onChange={(e) => setValues((v) => ({ ...v, [r.key]: e.target.value }))}
                  aria-invalid={!r.result.ok}
                  aria-describedby={`${id}-status`}
                  className={`min-h-[44px] w-full rounded-lg border bg-surface-raised px-3 py-2.5 font-mono text-sm text-ink placeholder:text-ink-muted/70 ${
                    r.result.ok ? "border-line" : "border-fail-edge"
                  }`}
                />
              </div>

              <div
                id={`${id}-status`}
                className={`relative z-[1] flex items-center gap-3 border-l-2 bg-surface-raised px-5 py-3 transition-colors lg:border-l-0 lg:border-t lg:border-t-line-soft lg:bg-transparent lg:px-7 lg:py-4 ${r.result.ok ? "border-pass" : "border-fail"}`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                    r.result.ok ? "bg-pass-tint text-pass" : "bg-fail-tint text-fail"
                  }`}
                >
                  {r.result.ok ? (
                    <Check className="h-3.5 w-3.5" strokeWidth={3} aria-label="passes" />
                  ) : (
                    <X className="h-3.5 w-3.5" strokeWidth={3} aria-label="fails" />
                  )}
                </span>
                <span className="flex min-w-0 flex-col gap-0.5">
                  <code className="break-words font-mono text-[13px] text-ink">{r.rule}</code>
                  <span className={`text-[13px] ${r.result.ok ? "text-ink-muted" : "text-fail"}`}>
                    {r.result.ok ? r.result.note : r.result.reason}
                  </span>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 px-5 pb-4 pt-3 font-mono text-sm lg:border-t lg:border-line lg:px-7 lg:py-4">
                {r.result.ok ? (
                  <>
                    <span className="text-ink-muted" aria-hidden>
                      →
                    </span>
                    <span className="text-ink">{r.result.out}</span>
                    <span className="rounded-md bg-accent-soft px-2 py-0.5 text-xs text-accent">{r.type}</span>
                  </>
                ) : (
                  <span className="text-fail">blocked at the gate</span>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <div
        className={`flex flex-wrap items-center justify-between gap-4 border-t border-line px-5 py-5 lg:px-7 ${
          passed ? "bg-pass-wash" : "bg-fail-wash"
        }`}
      >
        <p role="status" aria-live="polite" className={`text-[17px] font-semibold ${passed ? "text-pass" : "text-fail-deep"}`}>
          {passed
            ? "✓ Booted. Your app runs on typed, validated config."
            : `✗ Boot stopped. ${bad} bad value${bad === 1 ? "" : "s"} caught before your app served a single request.`}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setValues(BROKEN)}
            className="min-h-[44px] rounded-full border border-line-strong bg-surface-raised px-4 text-[13px] font-medium text-ink-soft transition-colors hover:text-ink"
          >
            Break it
          </button>
          <button
            type="button"
            onClick={() => setValues(FIXED)}
            className="min-h-[44px] rounded-full border border-line-strong bg-surface-raised px-4 text-[13px] font-medium text-ink-soft transition-colors hover:text-ink"
          >
            Fix it
          </button>
        </div>
      </div>
    </div>
  );
}
