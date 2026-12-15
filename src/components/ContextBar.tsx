import type { ReactNode } from "react";
import { useTimeline, useVisible } from "../hooks";
import {
  BarGear,
  BarShell,
  ChevronIcon,
  ConvertIcon,
  FolderIcon,
  LinkIcon,
  NextIcon,
  PauseIcon,
  PdfIcon,
  PipIcon,
  PrevIcon,
  Reveal,
  ResizeIcon,
  SectionHeader,
  Window,
  ZipIcon,
} from "./ui";

export function ContextBar() {
  return (
    <section id="bar" className="relative overflow-hidden py-28">
      <div className="glow top-10 left-1/2 h-[380px] w-[700px] -translate-x-1/2 bg-violet-600/10" />
      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeader
          eyebrow="The context bar"
          title={
            <>
              A bar that knows <span className="text-gradient">what you're doing</span>
            </>
          }
        >
          A slim bar docked to the edge of your screen. It changes with what you're doing: actions for the files you select,
          Rewrite for the text you select, controls for what's playing. Clicking it never takes focus from your app.
        </SectionHeader>

        <div className="mt-16">
          <BarCards />
        </div>

        <Reveal className="mt-8">
          <div className="flex flex-wrap justify-center gap-2.5">
            {["Docks to any screen edge", "Small, medium or large", "Any monitor", "Hides when an app goes fullscreen", "Never steals focus"].map((t) => (
              <span key={t} className="rounded-full border border-white/[0.08] bg-white/[0.02] px-4 py-2 text-[13px] text-zinc-400">
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function BarCards() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">

          <Reveal>
            <FeatureCard
              title="File quick actions"
              body="Select files in File Explorer and the bar offers what makes sense: convert images to PNG or JPG, combine them into a PDF, resize, zip, or copy their paths."
            >
              <FilesScene />
            </FeatureCard>
          </Reveal>
          <Reveal delay={100}>
            <FeatureCard
              title="Media controls & picture-in-picture"
              body="Control Spotify, YouTube or any player. Expand it for a full seek bar, and pop browser videos out to picture-in-picture with one click."
            >
              <MediaScene />
            </FeatureCard>
          </Reveal>
    </div>
  );
}

function FeatureCard({ title, body, children }: { title: string; body: string; children: ReactNode }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.02]">
      <div className="p-7 pb-0">
        <h3 className="text-xl font-semibold text-white">{title}</h3>
        <p className="mt-2 text-[14.5px] leading-relaxed text-zinc-400">{body}</p>
      </div>
      <div className="mt-auto pt-7">{children}</div>
    </div>
  );
}

const PHOTOS = ["from-orange-400 to-rose-500", "from-sky-400 to-indigo-500", "from-emerald-400 to-teal-600", "from-fuchsia-400 to-violet-600"];
const NAMES = ["beach.bmp", "skyline.webp", "forest.png", "concert.jpg"];

function FilesScene() {
  const [ref, visible] = useVisible<HTMLDivElement>();
  // none selected → selected → pressing PDF → saved
  const step = useTimeline([1300, 1500, 1200, 2600], visible, 3, "files");
  const selected = step >= 1;
  const chips: { icon: ReactNode; label: string; id: string }[] = [
    { id: "png", icon: <ConvertIcon className="h-4 w-4" />, label: "Convert to PNG" },
    { id: "pdf", icon: <PdfIcon className="h-4 w-4" />, label: "Combine into PDF" },
    { id: "resize", icon: <ResizeIcon className="h-4 w-4" />, label: "Resize 50%" },
    { id: "zip", icon: <ZipIcon className="h-4 w-4" />, label: "Compress to ZIP" },
    { id: "path", icon: <LinkIcon className="h-4 w-4" />, label: "Copy paths" },
  ];
  return (
    <div ref={ref} className="bg-[radial-gradient(ellipse_at_30%_0%,#1b2540_0%,transparent_60%),#0b0b10]">
      <div className="px-6 pb-6">
        <Window title="File Explorer — Pictures" bodyClassName="grid grid-cols-4 gap-3 p-4">
          {PHOTOS.map((g, i) => (
            <div
              key={i}
              className={`rounded-lg p-1.5 transition-all duration-300 ${selected && i < 3 ? "bg-sky-400/15 ring-1 ring-sky-400/50" : ""}`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className={`aspect-square rounded-md bg-gradient-to-br ${g}`} />
              <div className="mt-1.5 truncate text-center text-[10px] text-zinc-400">{NAMES[i]}</div>
            </div>
          ))}
        </Window>
      </div>
      <BarShell compact className="overflow-hidden">
        <span className="flex min-w-0 flex-1 items-center gap-1 overflow-hidden">
          {step === 3 ? (
            <span className="rise flex h-7 items-center gap-2 rounded-lg bg-emerald-400/10 px-2.5 whitespace-nowrap text-emerald-200">
              ✓ Saved beach-skyline-forest.pdf
            </span>
          ) : selected ? (
            <>
              <span className="rise flex h-7 shrink-0 items-center gap-1.5 rounded-lg bg-sky-400/10 px-2.5 font-medium text-sky-200">
                <FolderIcon className="h-4 w-4" />3 images
              </span>
              {chips.map((c, i) => (
                <span
                  key={c.id}
                  className={`rise flex h-7 shrink-0 items-center gap-1.5 rounded-lg px-2 whitespace-nowrap ring-1 ring-inset transition-all ${
                    step === 2 && c.id === "pdf"
                      ? "scale-95 bg-white/[0.12] text-white ring-white/20"
                      : step === 2
                        ? "bg-white/[0.04] text-zinc-200 opacity-40 ring-white/[0.06]"
                        : "bg-white/[0.04] text-zinc-200 ring-white/[0.06]"
                  }`}
                  style={{ animationDelay: `${i * 40}ms` }}
                >
                  {step === 2 && c.id === "pdf" ? (
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-sky-300" />
                  ) : (
                    c.icon
                  )}
                  {(c.id === "png" || c.id === "pdf") && <span className="hidden sm:inline">{c.label}</span>}
                </span>
              ))}
            </>
          ) : (
            <span className="truncate px-2 text-zinc-500">Select files in File Explorer for quick actions</span>
          )}
        </span>
        <BarGear />
      </BarShell>
    </div>
  );
}

function MediaScene() {
  const [ref, visible] = useVisible<HTMLDivElement>();
  // collapsed → expanded → PiP pressed → floating video
  const step = useTimeline([1600, 2600, 700, 3000], visible, 3, "media");
  const expanded = step >= 1;
  const pip = step === 3;
  return (
    <div ref={ref} className="relative bg-[radial-gradient(ellipse_at_70%_0%,#3a1530_0%,transparent_60%),#0b0b10]">
      <div className="relative h-[196px] px-6">
        <Window title="Lofi study session — Browser" className="h-[176px]" bodyClassName="p-3">
          <div className={`relative h-[118px] overflow-hidden rounded-lg bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-amber-400 transition-opacity duration-500 ${pip ? "opacity-25" : ""}`}>
            <div className="eq absolute bottom-3 left-3 flex h-10 items-end gap-1">
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className="w-1.5 rounded-sm bg-white/80" style={{ height: "100%", animationDelay: `${i * 120}ms` }} />
              ))}
            </div>
            {pip && <span className="absolute inset-0 flex items-center justify-center text-[11px] text-white/80">Playing in picture-in-picture</span>}
          </div>
        </Window>
        {pip && (
          <div className="pop absolute right-8 bottom-[-6px] z-10 w-40 overflow-hidden rounded-lg border border-white/20 shadow-2xl shadow-black/80">
            <div className="relative h-[90px] bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-amber-400">
              <div className="eq absolute bottom-2 left-2 flex h-6 items-end gap-0.5">
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className="w-1 rounded-sm bg-white/80" style={{ height: "100%", animationDelay: `${i * 120}ms` }} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      <BarShell compact>
        <span className="min-w-0 flex-1" />
        <span className="flex shrink-0 items-center gap-1 rounded-lg bg-white/[0.03] p-0.5 pr-1 ring-1 ring-inset ring-white/[0.05]">
          <span className="h-6 w-6 shrink-0 rounded-md bg-gradient-to-br from-indigo-500 to-fuchsia-500" />
          {!expanded && (
            <span className="hidden max-w-[120px] flex-col px-1.5 leading-tight sm:flex">
              <span className="truncate font-medium text-zinc-100">Lofi study session</span>
              <span className="truncate text-[0.85em] text-zinc-500">Chrome</span>
            </span>
          )}
          <span className="flex h-7 w-7 items-center justify-center text-zinc-300">
            <PrevIcon className="h-3.5 w-3.5" />
          </span>
          <span className={`flex h-7 w-7 items-center justify-center ${expanded ? "rounded-full bg-zinc-100 text-zinc-900" : "text-zinc-300"}`}>
            <PauseIcon className="h-3.5 w-3.5" />
          </span>
          <span className="flex h-7 w-7 items-center justify-center text-zinc-300">
            <NextIcon className="h-3.5 w-3.5" />
          </span>
          {expanded && (
            <span className="rise flex items-center gap-2 px-1.5 tabular-nums">
              <span className="text-[0.85em] text-zinc-400">1:42</span>
              <span className="relative h-1 w-20 overflow-hidden rounded-full bg-white/10 sm:w-32">
                <span
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-violet-400 to-sky-400"
                  style={{ width: "38%", animation: visible ? "progress 30s linear" : undefined, maxWidth: "100%" }}
                />
              </span>
              <span className="text-[0.85em] text-zinc-500">4:30</span>
            </span>
          )}
          {expanded && (
            <span
              className={`rise flex h-7 w-7 items-center justify-center rounded-md transition-all ${
                step === 2 ? "scale-90 bg-violet-500/30 text-white ring-1 ring-violet-300/50" : "text-zinc-300"
              }`}
            >
              <PipIcon className="h-4 w-4" />
            </span>
          )}
          <span className="flex h-7 w-7 items-center justify-center text-zinc-500">
            <ChevronIcon className={`h-3.5 w-3.5 transition-transform ${expanded ? "rotate-180" : ""}`} />
          </span>
        </span>
        <BarGear />
      </BarShell>
    </div>
  );
}
