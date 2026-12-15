import { useLayoutEffect, useRef, useState } from "react";
import { useTimeline, useTyped, useVisible } from "../hooks";
import { BarGear, BarShell, CheckIcon, MediaPill, Reveal, RewriteChip, SectionHeader, SparklesIcon, Window } from "./ui";

const BEFORE = "hey can u send me the reprot by tommorow? i realy need it for the meting with the clint";
const AFTER = "Hey, could you send me the report by tomorrow? I really need it for the meeting with the client.";

// typing → select → point at the button → rewriting → applying → done
const DURATIONS = [3300, 1100, 1300, 2600, 800, 2800];
const STEP_CARDS = [
  { n: 1, title: "Select text, anywhere", body: "A chat, an email, a browser form, Notepad or Word. If you can type in it, DevClip can fix it." },
  { n: 2, title: "Click Rewrite in the bar", body: "The bar notices the selection and offers Rewrite, with the word count. No copying or switching apps." },
  { n: 3, title: "Watch it fix itself", body: "The AI fixes spelling, grammar and clarity, and the new text replaces your selection. Ctrl+Z undoes it." },
];

export function RewriteDemo() {
  return (
    <section id="rewrite" className="relative overflow-hidden py-28">
      <div className="glow top-20 -left-40 h-[420px] w-[520px] bg-violet-600/15" />
      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeader
          eyebrow="Rewrite with AI"
          title={
            <>
              Select. Click. <span className="text-gradient">Perfect.</span>
            </>
          }
        >
          Fix typos, grammar and awkward wording right where you're writing. It keeps your tone, language and formatting.
        </SectionHeader>
        <RewriteScene />
      </div>
    </section>
  );
}

export function RewriteScene() {
  const [sceneRef, visible] = useVisible<HTMLDivElement>();
  const step = useTimeline(DURATIONS, visible, 5, "rewrite");
  const typed = useTyped(BEFORE, step === 0, 32);
  const activeCard = step <= 1 ? 0 : step === 2 ? 1 : 2;

  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const chipRef = useRef<HTMLSpanElement>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);
  useLayoutEffect(() => {
    const box = containerRef.current?.getBoundingClientRect();
    const target = (step >= 2 && step <= 3 ? chipRef : textRef).current?.getBoundingClientRect();
    if (!box || !target) return;
    if (step >= 2 && step <= 3) setCursor({ x: target.left - box.left + target.width * 0.4, y: target.top - box.top + target.height * 0.55 });
    else setCursor({ x: target.right - box.left - 12, y: target.bottom - box.top - 4 });
  }, [step, typed.length]);

  const text = step >= 4 ? AFTER : step === 0 ? typed : BEFORE;
  const hl = step === 1 || step === 2 ? "hl hl-select" : step === 3 || step === 4 ? "hl hl-think" : step === 5 ? "hl hl-done" : "";
  const showChip = step >= 2 && step <= 4;

  return (
    <div className="mt-16 grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
      <div className="order-2 space-y-3 lg:order-1">
        {STEP_CARDS.map((c, i) => (
          <Reveal key={c.n} delay={i * 90}>
            <div
              className={`rounded-2xl border p-5 transition-all duration-500 ${
                activeCard === i
                  ? "border-violet-400/40 bg-violet-500/[0.08] shadow-[0_0_40px_-12px_rgba(139,92,246,0.6)]"
                  : "border-white/[0.06] bg-white/[0.02]"
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-[13px] font-bold transition-colors duration-500 ${
                    activeCard === i ? "bg-violet-400 text-[#1a1033]" : "bg-white/[0.07] text-zinc-400"
                  }`}
                >
                  {c.n}
                </span>
                <h3 className="text-[16px] font-semibold text-white">{c.title}</h3>
              </div>
              <p className="mt-2 pl-10 text-[14.5px] leading-relaxed text-zinc-400">{c.body}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="order-1 lg:order-2">
        <div ref={sceneRef}>
          <div
            ref={containerRef}
            className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[radial-gradient(ellipse_at_70%_0%,#22184a_0%,transparent_60%),#0b0b10] shadow-[0_40px_120px_-30px_rgba(124,58,237,0.4)]"
          >
            <div className="p-4 pb-5 sm:p-7 sm:pb-8">
              <Window title="Messages — Priya" bodyClassName="p-4 sm:p-5">
                <div className="space-y-2.5 text-[13.5px]">
                  <div className="max-w-[78%] rounded-2xl rounded-tl-md bg-white/[0.06] px-3.5 py-2 text-zinc-200">
                    Hi! Are we still on for the client meeting on Friday? 🙂
                  </div>
                  <div className="max-w-[78%] rounded-2xl rounded-tl-md bg-white/[0.06] px-3.5 py-2 text-zinc-200">
                    I'll need the latest numbers before then.
                  </div>
                </div>

                {/* Compose box */}
                <div className="relative mt-16 sm:mt-20">
                  {step >= 3 && <StatusPill step={step} />}
                  <div className="relative overflow-hidden rounded-xl border border-white/[0.1] bg-[#0d0d12] px-4 py-3.5 text-[14.5px] leading-[1.75] text-zinc-100">
                    <span ref={textRef} className={hl} key={step === 5 ? "done" : "text"}>
                      {text}
                    </span>
                    {step === 0 && <span className="caret" />}
                    {step === 4 && <span className="sweep" />}
                    {(step === 3 || step === 4) && <Sparkles />}
                  </div>
                </div>
              </Window>
            </div>

            <BarShell>
              <span className="flex min-w-0 flex-1 items-center gap-1 overflow-hidden">
                {showChip ? (
                  <span ref={chipRef} className="pop">
                    <RewriteChip words={18} state={step === 2 ? "hover" : "busy"} />
                  </span>
                ) : (
                  <span ref={chipRef} className="truncate px-2 text-zinc-500">
                    {step === 5 ? (
                      <span className="flex items-center gap-1.5 rounded-lg bg-emerald-400/10 px-2.5 py-1 text-emerald-200">
                        ✓ Rewritten — Ctrl+Z to undo
                      </span>
                    ) : (
                      "Select text to rewrite"
                    )}
                  </span>
                )}
              </span>
              <MediaPill />
              <BarGear />
            </BarShell>

            {/* Pointer */}
            <div
              className={`pointer-events-none absolute top-0 left-0 z-20 ${cursor ? "transition-transform duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)]" : "opacity-0"}`}
              style={cursor ? { transform: `translate(${cursor.x}px, ${cursor.y}px)` } : undefined}
            >
              {step === 3 && <span className="absolute -top-3 -left-3 h-6 w-6 animate-ping rounded-full bg-violet-400/50" />}
              <svg width="18" height="22" viewBox="0 0 18 22" className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
                <path d="M1 1v16l4.5-4 3 7 3-1.3-3-6.7H15z" fill="white" stroke="#18181b" strokeWidth="1.3" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

function StatusPill({ step }: { step: number }) {
  return (
    <div className={`pill absolute -top-12 left-0 z-10 flex items-center gap-2 rounded-full px-3 py-1.5 text-[12px] whitespace-nowrap rise ${step === 5 ? "pill-done" : ""}`}>
      {step === 5 ? (
        <>
          <CheckIcon className="h-3.5 w-3.5 text-emerald-300" />
          <span className="font-medium text-zinc-100">Rewritten</span>
          <span className="text-zinc-500">·</span>
          <span className="text-zinc-400">Ctrl+Z to undo</span>
        </>
      ) : (
        <>
          <SparklesIcon className="spin-pulse h-3.5 w-3.5 text-violet-300" />
          <span className="font-medium text-zinc-100">
            {step === 4 ? "Applying" : "Rewriting"}
            {step === 3 && (
              <>
                <span className="dot">.</span>
                <span className="dot" style={{ animationDelay: "160ms" }}>.</span>
                <span className="dot" style={{ animationDelay: "320ms" }}>.</span>
              </>
            )}
          </span>
          {step === 3 && <span className="hidden max-w-[220px] truncate text-zinc-400 sm:inline">Hey, could you send me the report…</span>}
        </>
      )}
    </div>
  );
}

const SPARKS = [
  { l: "8%", t: "6%", s: 10, d: 0 },
  { l: "34%", t: "82%", s: 8, d: 300 },
  { l: "52%", t: "4%", s: 12, d: 700 },
  { l: "71%", t: "78%", s: 9, d: 200 },
  { l: "88%", t: "10%", s: 11, d: 900 },
  { l: "20%", t: "50%", s: 7, d: 1200 },
];

function Sparkles() {
  return (
    <>
      {SPARKS.map((p, i) => (
        <svg
          key={i}
          viewBox="0 0 16 16"
          className="twinkle pointer-events-none absolute text-violet-200 drop-shadow-[0_0_4px_rgba(167,139,250,0.9)]"
          style={{ left: p.l, top: p.t, width: p.s, height: p.s, animationDelay: `${p.d}ms` }}
          fill="currentColor"
          aria-hidden
        >
          <path d="M8 0c.4 3.9 2.1 5.6 6 6-3.9.4-5.6 2.1-6 6-.4-3.9-2.1-5.6-6-6 3.9-.4 5.6-2.1 6-6z" transform="translate(0 2)" />
        </svg>
      ))}
    </>
  );
}
