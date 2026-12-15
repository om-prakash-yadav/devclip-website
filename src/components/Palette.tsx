import { useTimeline, useTyped, useVisible } from "../hooks";
import { Kbd, LockIcon, Reveal, SearchIcon, SectionHeader, ShieldIcon, SparklesIcon, TypeGlyph, type ClipType } from "./ui";

const QUERY = "the error from the checkout page";
// typing → results → action menu → streaming answer
const DURATIONS = [2200, 1300, 1500, 4200];

const ALL: { type: ClipType; text: string; time: string; match?: boolean }[] = [
  { type: "url", text: "https://staging.shop.dev/checkout?step=payment", time: "4m" },
  { type: "json", text: '{ "cart": { "id": "c_92", "total": 129.5 } }', time: "12m" },
  { type: "error", text: "PaymentError: card_declined at submitOrder (checkout.ts:88)", time: "41m", match: true },
  { type: "sql", text: "UPDATE orders SET status = 'paid' WHERE id = $1", time: "1h" },
  { type: "text", text: "Remember to email the design review notes", time: "2h" },
  { type: "code", text: "export async function submitOrder(cart: Cart) {", time: "3h" },
];

const ACTIONS = ["Explain Error / Stack Trace", "Convert JSON → TypeScript Interface", "Format & Optimize SQL", "Custom Prompt…"];

const ANSWER: { h: string; body: string }[] = [
  { h: "What happened", body: "The payment provider declined the card while submitOrder was placing the order." },
  { h: "Likely cause", body: "A test card that always declines, or the amount wasn't converted to cents." },
  { h: "Fix", body: "Send Math.round(total * 100) and use a test card that succeeds in staging." },
];

export function Palette() {
  return (
    <section id="palette" className="relative overflow-hidden py-28">
      <div className="glow top-40 -right-40 h-[420px] w-[520px] bg-sky-500/10" />
      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeader
          eyebrow="The clipboard palette"
          title={
            <>
              Everything you copied. <span className="text-gradient">Found by meaning.</span>
            </>
          }
        >
          Press <Kbd>Ctrl</Kbd> <Kbd>Shift</Kbd> <Kbd>V</Kbd> in any app. Search the way you remember it: "that error from checkout"
          finds the stack trace, even when it doesn't contain those words.
        </SectionHeader>
        <PaletteScene />
        <AiActions />
        <SecretGuard />
      </div>
    </section>
  );
}

export function PaletteScene() {
  const [ref, visible] = useVisible<HTMLDivElement>();
  const step = useTimeline(DURATIONS, visible, 3, "palette");
  const query = useTyped(QUERY, step === 0, 45);
  const shownQuery = step === 0 ? query : QUERY;
  const list = step === 0 ? ALL : [ALL[2], ...ALL.filter((_, i) => i !== 2)];
  const streamed = useTyped(ANSWER.map((a) => a.body).join("|"), step === 3, 12);
  const parts = streamed.split("|");

  return (
    <Reveal className="mt-16">
      <div ref={ref} className="relative mx-auto max-w-4xl">
        <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-violet-500/30 via-white/[0.04] to-transparent blur-[1px]" />
        <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-[0_40px_120px_-30px_rgba(56,189,248,0.25)]">
          <div className="flex h-14 items-center gap-3 border-b border-zinc-800/80 px-5">
            <SearchIcon className="h-[18px] w-[18px] text-zinc-500" />
            <span className="text-[15px] text-zinc-100">
              {shownQuery || <span className="text-zinc-600">Search your clipboard…</span>}
              {step === 0 && <span className="caret" />}
            </span>
            <span className="ml-auto hidden text-[11px] text-zinc-600 sm:inline">semantic · on-device</span>
          </div>
          <div className="flex min-h-[340px]">
            <ul className="w-full divide-y divide-zinc-900 sm:w-[46%] sm:border-r sm:border-zinc-800/80">
              {list.map((c, i) => (
                <li
                  key={c.text}
                  className={`flex items-center gap-3 px-4 py-3 transition-colors duration-300 ${step >= 1 && i === 0 ? "bg-violet-500/[0.12]" : ""} ${step >= 1 && i > 0 ? "opacity-50" : ""}`}
                >
                  <TypeGlyph type={c.type} />
                  <span className="min-w-0 flex-1 truncate font-mono text-[12px] text-zinc-300">{c.text}</span>
                  {step >= 1 && c.match ? (
                    <span className="pop shrink-0 rounded bg-violet-400/15 px-1.5 py-0.5 text-[10px] font-medium text-violet-300">match</span>
                  ) : (
                    <span className="shrink-0 text-[10.5px] text-zinc-600">{c.time}</span>
                  )}
                </li>
              ))}
            </ul>
            <div className="relative hidden min-w-0 flex-1 bg-zinc-900/30 p-5 sm:block">
              {step >= 1 && (
                <div className="rise">
                  <span className="rounded-md bg-rose-400/10 px-2 py-0.5 text-[11px] font-medium text-rose-300 ring-1 ring-inset ring-rose-400/20">Error</span>
                  <pre className="mt-3 font-mono text-[11.5px] leading-relaxed whitespace-pre-wrap text-rose-200/80">
                    {"PaymentError: card_declined\n  at submitOrder (checkout.ts:88)\n  at async handlePay (PayButton.tsx:31)"}
                  </pre>
                </div>
              )}
              {step === 2 && (
                <div className="pop absolute inset-x-5 top-28 rounded-xl border border-white/10 bg-[#18181d] p-1.5 shadow-2xl">
                  {ACTIONS.map((a, i) => (
                    <div key={a} className={`flex items-center gap-2 rounded-lg px-3 py-2 text-[12.5px] ${i === 0 ? "bg-violet-500/15 text-white" : "text-zinc-400"}`}>
                      <SparklesIcon className={`h-3.5 w-3.5 ${i === 0 ? "text-violet-300" : "text-zinc-600"}`} />
                      {a}
                      {i === 0 && <span className="ml-auto text-[10px] text-violet-300/70">suggested</span>}
                    </div>
                  ))}
                </div>
              )}
              {step === 3 && (
                <div className="rise mt-4 space-y-2.5 rounded-xl border border-violet-400/20 bg-violet-500/[0.06] p-4 text-[12.5px]">
                  <div className="flex items-center gap-2 text-[11px] text-violet-300">
                    <SparklesIcon className="h-3.5 w-3.5" /> Explain Error
                  </div>
                  {ANSWER.map((a, i) =>
                    parts[i] !== undefined ? (
                      <p key={a.h} className="leading-relaxed text-zinc-300">
                        <b className="text-zinc-100">{a.h}:</b> {parts[i]}
                      </p>
                    ) : null,
                  )}
                </div>
              )}
            </div>
          </div>
          <div className="flex h-9 items-center gap-5 border-t border-zinc-800/80 bg-zinc-900/40 px-5 text-[11px] text-zinc-500">
            <span>↵ Paste</span>
            <span>Tab AI actions</span>
            <span className="hidden sm:inline">Ctrl+P Pin</span>
            <span className="ml-auto hidden sm:inline">Text · images · files</span>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

const AI_ACTIONS = [
  {
    title: "Explain errors",
    body: "Paste a stack trace, get what happened, the likely cause and the fix.",
    before: "TypeError: x.map is not a function",
    after: "Cause: x is an object, not an array…",
    tint: "rose",
  },
  {
    title: "JSON → TypeScript",
    body: "Turn API responses into exported interfaces, with optional fields inferred.",
    before: '{ "id": 1, "tags": ["a"] }',
    after: "export interface Root { id: number; tags: string[] }",
    tint: "amber",
  },
  {
    title: "JSON → Zod",
    body: "A ready-to-use Zod schema plus its inferred type.",
    before: '{ "email": "a@b.co" }',
    after: "z.object({ email: z.string() })",
    tint: "amber",
  },
  {
    title: "Format & optimize SQL",
    body: "Readable queries, plus notes on indexes and slow patterns.",
    before: "select * from users where lower(email)=…",
    after: "SELECT id, email FROM users WHERE …",
    tint: "emerald",
  },
  {
    title: "Diff two clips",
    body: "What changed between two versions, as bullets and a unified diff.",
    before: "timeout: 30",
    after: "- timeout: 30\n+ timeout: 60",
    tint: "sky",
  },
  {
    title: "Ask anything",
    body: "Your own prompt about any clip: summarize, translate, write tests…",
    before: "\"Write unit tests for this\"",
    after: "describe('submitOrder', () => { … })",
    tint: "violet",
  },
] as const;

const TINTS: Record<string, string> = {
  rose: "text-rose-300",
  amber: "text-amber-300",
  emerald: "text-emerald-300",
  sky: "text-sky-300",
  violet: "text-violet-300",
};

export function AiActions() {
  return (
    <div className="mt-24">
      <Reveal className="text-center">
        <h3 className="text-2xl font-bold tracking-tight text-white">One keystroke from an answer</h3>
        <p className="mt-2 text-zinc-400">
          AI actions suggested for what you copied. Open them with <Kbd>Tab</Kbd>.
        </p>
      </Reveal>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {AI_ACTIONS.map((a, i) => (
          <Reveal key={a.title} delay={(i % 3) * 80}>
            <div className="group h-full rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-white/[0.04]">
              <h4 className="flex items-center gap-2 text-[16px] font-semibold text-white">
                <SparklesIcon className={`h-4 w-4 ${TINTS[a.tint]}`} />
                {a.title}
              </h4>
              <p className="mt-2 text-[14px] leading-relaxed text-zinc-400">{a.body}</p>
              <div className="mt-4 space-y-1.5 rounded-xl border border-white/[0.06] bg-black/30 p-3 font-mono text-[11px]">
                <div className="truncate text-zinc-500">{a.before}</div>
                <div className="text-zinc-600">↓</div>
                <div className={`whitespace-pre-wrap ${TINTS[a.tint]}`}>{a.after}</div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export function SecretGuard() {
  const [ref, visible] = useVisible<HTMLDivElement>();
  const step = useTimeline([1800, 2600], visible, 1, "guard");
  return (
    <Reveal className="mt-24">
      <div ref={ref} className="border-gradient grid items-center gap-8 rounded-3xl p-7 sm:p-10 md:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-1 text-[12px] font-medium text-emerald-300 ring-1 ring-inset ring-emerald-400/20">
            <ShieldIcon className="h-3.5 w-3.5" /> Secret Guard
          </span>
          <h3 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">Your keys never leave your machine</h3>
          <p className="mt-3 text-[15.5px] leading-relaxed text-zinc-400">
            Before anything goes to an AI provider, DevClip scans it for API keys, tokens, passwords and private keys, and
            masks them. Clips with secrets are flagged, and Rewrite won't send them at all.
          </p>
        </div>
        <div className="rounded-2xl border border-white/[0.07] bg-black/40 p-5 font-mono text-[12.5px] leading-[1.9]">
          <div className="text-zinc-500"># .env.local</div>
          <div className="text-zinc-300">
            DATABASE_URL=<span className="text-sky-300">postgres://localhost/shop</span>
          </div>
          <div className="text-zinc-300">
            OPENAI_API_KEY=
            {step === 0 ? (
              <span className="text-amber-200">sk-proj-7hQ2xV9mR4kT1wZ8…</span>
            ) : (
              <span className="mask-in inline-flex items-center gap-1 rounded bg-emerald-400/10 px-1.5 text-emerald-300 ring-1 ring-inset ring-emerald-400/25">
                <LockIcon className="h-3 w-3" />
                [REDACTED:ai_api_key]
              </span>
            )}
          </div>
          <div className="text-zinc-300">
            STRIPE_SECRET=
            {step === 0 ? (
              <span className="text-amber-200">sk_live_51Hx…</span>
            ) : (
              <span className="mask-in inline-flex items-center gap-1 rounded bg-emerald-400/10 px-1.5 text-emerald-300 ring-1 ring-inset ring-emerald-400/25" style={{ animationDelay: "150ms" }}>
                <LockIcon className="h-3 w-3" />
                [REDACTED:stripe_key]
              </span>
            )}
          </div>
          <div className="mt-3 border-t border-white/[0.06] pt-3 font-sans text-[12px] text-zinc-500">
            {step === 0 ? "Scanning before sending…" : "✓ 2 secrets masked · nothing else changed"}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
