import { useEffect, useState } from "react";
import { DOWNLOAD_URL, REPO_URL, VERSION } from "../site";
import {
  BarGear,
  BarShell,
  GitHubIcon,
  Kbd,
  Logo,
  MediaPill,
  RewriteChip,
  SearchIcon,
  TypeGlyph,
  WindowsIcon,
  type ClipType,
} from "./ui";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-white/[0.06] bg-[#07070a]/80 backdrop-blur-xl" : ""
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center gap-8 px-5">
        <a href="#top" className="flex items-center gap-2.5">
          <Logo className="h-7 w-7" />
          <span className="text-[17px] font-bold tracking-tight text-white">
            Dev<span className="text-violet-300">Clip</span>
          </span>
        </a>
        <div className="hidden items-center gap-7 text-[14px] text-zinc-400 md:flex">
          <a href="#rewrite" className="transition-colors hover:text-white">Rewrite</a>
          <a href="#palette" className="transition-colors hover:text-white">Clipboard</a>
          <a href="#bar" className="transition-colors hover:text-white">Context bar</a>
          <a href="#privacy" className="transition-colors hover:text-white">Privacy</a>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <a
            href={REPO_URL}
            className="hidden h-9 items-center gap-2 rounded-lg px-3 text-[14px] text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white sm:flex"
          >
            <GitHubIcon className="h-4 w-4" />
            GitHub
          </a>
          <a href={DOWNLOAD_URL} className="btn-primary flex h-9 items-center gap-2 rounded-lg px-4 text-[14px] font-semibold text-white">
            <WindowsIcon className="h-3.5 w-3.5" />
            Download
          </a>
        </div>
      </nav>
    </header>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-24 sm:pt-44">
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="glow -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 bg-violet-600/25" />
      <div className="glow top-40 -right-40 h-[380px] w-[480px] bg-sky-500/15" />

      <div className="relative mx-auto max-w-6xl px-5 text-center">
        <a
          href="#rewrite"
          className="rise mx-auto inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-3.5 py-1.5 text-[13px] text-violet-200 transition-colors hover:bg-violet-500/15"
        >
          <span className="rounded-full bg-violet-400/90 px-1.5 py-px text-[10px] font-bold uppercase tracking-wide text-[#1a1033]">New</span>
          Rewrite with AI, in any app
          <span aria-hidden>→</span>
        </a>
        <h1 className="rise mx-auto mt-7 max-w-4xl text-[40px] font-extrabold leading-[1.04] tracking-[-0.035em] text-white sm:text-7xl" style={{ animationDelay: "60ms" }}>
          Your clipboard,
          <br />
          <span className="text-gradient">with a brain.</span>
        </h1>
        <p className="rise mx-auto mt-6 max-w-2xl text-[18px] leading-relaxed text-zinc-400 sm:text-xl" style={{ animationDelay: "120ms" }}>
          DevClip remembers everything you copy and finds it by meaning. It fixes your writing in any app, and docks a
          smart bar that knows what you're doing. Everything stays on your PC.
        </p>
        <div className="rise mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row" style={{ animationDelay: "180ms" }}>
          <a href={DOWNLOAD_URL} className="btn-primary flex h-12 items-center gap-2.5 rounded-xl px-6 text-[15px] font-semibold text-white">
            <WindowsIcon className="h-4 w-4" />
            Download for Windows
          </a>
          <a
            href="#rewrite"
            className="flex h-12 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 text-[15px] font-medium text-zinc-200 transition-colors hover:bg-white/[0.07]"
          >
            See how it works
          </a>
        </div>
        <p className="rise mt-4 text-[13px] text-zinc-500" style={{ animationDelay: "220ms" }}>
          Free · v{VERSION} · Windows 10 & 11 · Press <Kbd>Ctrl</Kbd> <Kbd>Shift</Kbd> <Kbd>V</Kbd> to open it anywhere
        </p>

        <div className="rise relative mx-auto mt-16 max-w-5xl" style={{ animationDelay: "300ms" }}>
          <DesktopScene />
        </div>
      </div>
    </section>
  );
}

const CLIPS: { type: ClipType; text: string; time: string }[] = [
  { type: "error", text: "TypeError: Cannot read properties of undefined (reading 'map')", time: "2m" },
  { type: "json", text: '{ "id": 4182, "status": "shipped", "items": [ … ] }', time: "9m" },
  { type: "sql", text: "SELECT u.name, COUNT(o.id) FROM users u JOIN orders o …", time: "21m" },
  { type: "url", text: "https://tauri.app/start/prerequisites", time: "1h" },
  { type: "color", text: "#8B5CF6", time: "1h" },
  { type: "code", text: "const debounced = useDebounced(query, 150);", time: "3h" },
];

/** A stylized desktop: an app window, the palette floating over it, and the bar docked at the bottom. */
export function DesktopScene() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[radial-gradient(ellipse_at_20%_0%,#2a1d4a_0%,transparent_55%),radial-gradient(ellipse_at_90%_30%,#0c3550_0%,transparent_50%),#0b0b10] shadow-[0_40px_120px_-30px_rgba(124,58,237,0.45)]">
      <div className="relative h-[430px] sm:h-[480px]">
        {/* Background app */}
        <div className="absolute top-8 left-6 hidden w-[46%] rounded-xl border border-white/[0.07] bg-[#121218]/90 p-4 text-left sm:block">
          <div className="mb-3 flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
          </div>
          {[82, 64, 90, 48, 74, 58, 86, 40].map((w, i) => (
            <div key={i} className="mb-2.5 h-2 rounded-full bg-white/[0.06]" style={{ width: `${w}%` }} />
          ))}
        </div>

        {/* Palette */}
        <div className="float absolute top-6 left-1/2 w-[92%] -translate-x-1/2 sm:top-10 sm:left-[56%] sm:w-[62%]">
          <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950/[0.97] text-left shadow-2xl shadow-black/70">
            <div className="flex h-11 items-center gap-3 border-b border-zinc-800/80 px-4">
              <SearchIcon className="h-4 w-4 text-zinc-500" />
              <span className="text-[14px] text-zinc-100">
                that undefined map error
                <span className="caret" />
              </span>
              <span className="ml-auto text-[11px] text-zinc-600">6 clips</span>
            </div>
            <div className="flex">
              <ul className="w-full divide-y divide-zinc-900 sm:w-[48%] sm:border-r sm:border-zinc-800/80">
                {CLIPS.map((c, i) => (
                  <li key={i} className={`flex items-center gap-2.5 px-3 py-2 ${i === 0 ? "bg-violet-500/[0.12]" : ""}`}>
                    <TypeGlyph type={c.type} />
                    <span className="min-w-0 flex-1 truncate font-mono text-[11px] text-zinc-300">{c.text}</span>
                    <span className="text-[10px] text-zinc-600">{c.time}</span>
                  </li>
                ))}
              </ul>
              <div className="hidden min-w-0 flex-1 bg-zinc-900/30 p-3 sm:block">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-rose-400/10 px-2 py-0.5 text-[11px] font-medium text-rose-300 ring-1 ring-inset ring-rose-400/20">Error</span>
                  <span className="rounded-md bg-violet-400/10 px-2 py-0.5 text-[11px] font-medium text-violet-300 ring-1 ring-inset ring-violet-400/20">
                    Semantic match
                  </span>
                </div>
                <pre className="mt-3 overflow-hidden font-mono text-[10.5px] leading-relaxed whitespace-pre-wrap text-rose-200/80">
                  {"TypeError: Cannot read properties\nof undefined (reading 'map')\n  at OrderList (OrderList.tsx:42)\n  at renderWithHooks (react-dom…)"}
                </pre>
                <div className="mt-3 rounded-lg border border-violet-400/20 bg-violet-500/[0.07] p-2.5 text-[11px] text-zinc-300">
                  <span className="font-semibold text-violet-200">✨ Explain Error</span>
                  <p className="mt-1 text-zinc-400">
                    <b className="text-zinc-300">Likely cause:</b> <code className="font-mono text-[10px] text-sky-300">orders</code> is undefined on the first
                    render. Default it to <code className="font-mono text-[10px] text-sky-300">[]</code>…
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-8 items-center gap-4 border-t border-zinc-800/80 bg-zinc-900/40 px-4 text-[10.5px] text-zinc-500">
              <span>↵ Paste</span>
              <span>Tab AI actions</span>
              <span className="hidden sm:inline">Ctrl+P Pin</span>
            </div>
          </div>
        </div>

        {/* Bar */}
        <div className="absolute inset-x-0 bottom-0">
          <BarShell>
            <span className="flex min-w-0 flex-1 items-center gap-1 overflow-hidden">
              <RewriteChip words={23} />
            </span>
            <MediaPill />
            <BarGear />
          </BarShell>
        </div>
      </div>
    </div>
  );
}
