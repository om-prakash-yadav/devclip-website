import type { ReactNode } from "react";
import { useInView } from "../hooks";

export function Logo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`${className} shrink-0`} aria-hidden>
      <defs>
        <linearGradient id="dc-logo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a78bfa" />
          <stop offset="1" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="30" height="30" rx="8" fill="url(#dc-logo)" />
      <rect x="1.5" y="1.5" width="29" height="29" rx="7.5" fill="none" stroke="white" strokeOpacity="0.25" />
      <path
        d="m12.5 11.5-4.5 4.5 4.5 4.5M19.5 11.5l4.5 4.5-4.5 4.5"
        fill="none"
        stroke="white"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Fades and lifts its children in when scrolled into view. */
export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal ${inView ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function SectionHeader({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-violet-300/90">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-[42px] sm:leading-[1.1]">{title}</h2>
      {children && <p className="mt-4 text-[17px] leading-relaxed text-zinc-400">{children}</p>}
    </Reveal>
  );
}

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="inline-flex min-w-[22px] items-center justify-center rounded-md border border-white/15 border-b-white/25 bg-white/[0.06] px-1.5 py-0.5 font-sans text-[12px] font-medium text-zinc-200 shadow-[0_1px_0_rgba(255,255,255,0.08)]">
      {children}
    </kbd>
  );
}

/** A window frame for mockups. */
export function Window({
  title,
  children,
  className = "",
  bodyClassName = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-xl border border-white/[0.09] bg-[#111116] shadow-2xl shadow-black/60 ${className}`}>
      <div className="flex h-8 items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-3">
        <span className="truncate text-[11px] text-zinc-500">{title}</span>
        <span className="ml-auto flex gap-3 text-zinc-600">
          <span className="h-px w-2.5 self-center bg-current" />
          <span className="h-2.5 w-2.5 rounded-[2px] border border-current" />
          <span className="text-[13px] leading-none">×</span>
        </span>
      </div>
      <div className={bodyClassName}>{children}</div>
    </div>
  );
}

// ── Icons ──
type IconProps = { className?: string };
const stroke = (d: ReactNode, vb = "0 0 16 16") =>
  function Icon({ className = "h-4 w-4" }: IconProps) {
    return (
      <svg viewBox={vb} className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {d}
      </svg>
    );
  };
const fill = (d: string) =>
  function Icon({ className = "h-4 w-4" }: IconProps) {
    return (
      <svg viewBox="0 0 16 16" className={className} fill="currentColor" aria-hidden>
        <path d={d} />
      </svg>
    );
  };

export const SparklesIcon = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 16 16" className={className} fill="currentColor" aria-hidden>
    <path d="M6.5 1.5c.35 3.1 1.9 4.65 5 5-3.1.35-4.65 1.9-5 5-.35-3.1-1.9-4.65-5-5 3.1-.35 4.65-1.9 5-5z" />
    <path
      d="M12.5 9.5c.17 1.5.9 2.23 2.4 2.4-1.5.17-2.23.9-2.4 2.4-.17-1.5-.9-2.23-2.4-2.4 1.5-.17 2.23-.9 2.4-2.4zM12.75 1c.12 1 .6 1.5 1.6 1.6-1 .12-1.48.6-1.6 1.6-.12-1-.6-1.48-1.6-1.6 1-.1 1.48-.6 1.6-1.6z"
      opacity=".75"
    />
  </svg>
);
export const ClipboardIcon = stroke(
  <>
    <rect x="3" y="2.5" width="10" height="12" rx="2" />
    <path d="M6 2.5h4v2H6zM5.5 8h5M5.5 10.5h3.5" />
  </>,
);
export const GearIcon = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
export const SearchIcon = stroke(<path d="M7 12.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11zM14.5 14.5l-3.6-3.6" />);
export const ShieldIcon = stroke(<path d="M8 1.5 2.5 3.5v4c0 3.3 2.3 5.9 5.5 7 3.2-1.1 5.5-3.7 5.5-7v-4zM5.8 8l1.6 1.6 3-3.2" />);
export const LockIcon = stroke(
  <>
    <rect x="3" y="7" width="10" height="7.5" rx="1.8" />
    <path d="M5.2 7V5a2.8 2.8 0 0 1 5.6 0v2" />
  </>,
);
export const ChipIcon = stroke(
  <>
    <rect x="4" y="4" width="8" height="8" rx="1.5" />
    <path d="M6.5 1.5v2.5M9.5 1.5v2.5M6.5 12v2.5M9.5 12v2.5M1.5 6.5H4M1.5 9.5H4M12 6.5h2.5M12 9.5h2.5" />
  </>,
);
export const KeyIcon = stroke(<path d="M10 9.5a3.5 3.5 0 1 0-3.3-2.3L1.5 12.4v2.1h2.1l.9-.9v-1.2h1.2l1.5-1.5v-1.2h1.2z M11 5.2h.01" />);
export const EyeOffIcon = stroke(<path d="M2 2l12 12M6.6 6.7a2 2 0 0 0 2.7 2.7M4.2 4.4C2.8 5.3 1.8 6.6 1.5 8c.7 2.6 3.4 4.5 6.5 4.5 1.3 0 2.5-.3 3.5-.9M7 3.6c.3 0 .7-.1 1-.1 3.1 0 5.8 1.9 6.5 4.5-.2.9-.7 1.7-1.3 2.4" />);
export const FolderIcon = stroke(<path d="M1.5 4.5A1.5 1.5 0 0 1 3 3h3l1.5 1.5H13A1.5 1.5 0 0 1 14.5 6v5.5A1.5 1.5 0 0 1 13 13H3a1.5 1.5 0 0 1-1.5-1.5z" />);
export const ConvertIcon = stroke(<path d="M3 5.5h8.5L9.5 3.5M13 10.5H4.5l2 2" />);
export const PdfIcon = stroke(
  <>
    <path d="M9.5 1.5H4A1.5 1.5 0 0 0 2.5 3v10A1.5 1.5 0 0 0 4 14.5h8a1.5 1.5 0 0 0 1.5-1.5V5.5z" />
    <path d="M9.5 1.5v4h4" />
  </>,
);
export const ResizeIcon = stroke(<path d="M9.5 2.5h4v4M13.5 2.5 9 7M6.5 13.5h-4v-4M2.5 13.5 7 9" />);
export const ZipIcon = stroke(
  <>
    <rect x="2.5" y="1.5" width="11" height="13" rx="1.5" />
    <path d="M8 1.5v1M8 4v1M8 6.5v1M7 9h2v2.5H7z" />
  </>,
);
export const LinkIcon = stroke(<path d="M6.5 9.5a2.8 2.8 0 0 0 4 0l2-2a2.8 2.8 0 0 0-4-4l-.6.6M9.5 6.5a2.8 2.8 0 0 0-4 0l-2 2a2.8 2.8 0 0 0 4 4l.6-.6" />);
export const PipIcon = stroke(
  <>
    <path d="M14.5 7.5V4A1.5 1.5 0 0 0 13 2.5H3A1.5 1.5 0 0 0 1.5 4v8A1.5 1.5 0 0 0 3 13.5h4" />
    <rect x="9" y="9.5" width="5.5" height="4" rx="1" fill="currentColor" stroke="none" />
  </>,
);
export const ChevronIcon = stroke(<path d="M6 4 10 8l-4 4" />);
export const CheckIcon = stroke(<path d="m3.5 8.5 3 3 6-7" />);
export const DownloadIcon = stroke(<path d="M8 2v8.5M4.5 7.5 8 11l3.5-3.5M2.5 13.5h11" />);
export const PlayIcon = fill("M4.5 2.8v10.4a.8.8 0 0 0 1.2.7l8.3-5.2a.8.8 0 0 0 0-1.4L5.7 2.1a.8.8 0 0 0-1.2.7z");
export const PauseIcon = fill("M4 2.5h2.6v11H4zM9.4 2.5H12v11H9.4z");
export const PrevIcon = fill("M3 2.5h1.6v11H3zM13.5 3.3v9.4a.7.7 0 0 1-1.1.6L5.6 8.6a.7.7 0 0 1 0-1.2l6.8-4.7a.7.7 0 0 1 1.1.6z");
export const NextIcon = fill("M11.4 2.5H13v11h-1.6zM2.5 3.3v9.4a.7.7 0 0 0 1.1.6l6.8-4.7a.7.7 0 0 0 0-1.2L3.6 2.7a.7.7 0 0 0-1.1.6z");
export const WindowsIcon = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 16 16" className={className} fill="currentColor" aria-hidden>
    <path d="M1 2.3 6.6 1.5v5.4H1zM7.4 1.4 15 .3v6.6H7.4zM1 7.7h5.6v5.4L1 12.3zM7.4 7.7H15v6.6l-7.6-1.1z" />
  </svg>
);
export const GitHubIcon = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 16 16" className={className} fill="currentColor" aria-hidden>
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
  </svg>
);

// ── The DevClip bar ──

/** `compact` drops the brand and Clipboard labels, for narrow mockups. */
export function BarShell({ children, className = "", compact = false }: { children: ReactNode; className?: string; compact?: boolean }) {
  return (
    <div
      className={`flex h-11 items-center gap-1.5 border-t border-white/[0.07] bg-gradient-to-b from-zinc-900 to-[#0c0c0f] px-2 text-[12px] text-zinc-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] ${className}`}
    >
      <span className="flex shrink-0 items-center gap-2 rounded-lg px-1">
        <Logo className="h-[22px] w-[22px]" />
        <span className={`hidden font-semibold tracking-tight text-zinc-100 ${compact ? "" : "sm:inline"}`}>
          Dev<span className="text-violet-300">Clip</span>
        </span>
      </span>
      <BarDivider />
      <span className="flex shrink-0 items-center gap-1.5 rounded-lg px-2">
        <ClipboardIcon className="h-4 w-4" />
        <span className={`hidden ${compact ? "" : "sm:inline"}`}>Clipboard</span>
      </span>
      <BarDivider />
      {children}
    </div>
  );
}

export function BarDivider() {
  return <span className="h-1/2 w-px shrink-0 bg-gradient-to-b from-transparent via-white/15 to-transparent" />;
}

export function BarGear() {
  return (
    <>
      <BarDivider />
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-zinc-300">
        <GearIcon className="h-4 w-4" />
      </span>
    </>
  );
}

/** The bar's "Rewrite" button. */
export function RewriteChip({ words, state = "idle" }: { words: number; state?: "idle" | "hover" | "busy" }) {
  return (
    <span
      className={`relative flex h-7 shrink-0 items-center gap-1.5 overflow-hidden rounded-lg px-2.5 font-medium text-violet-100 ring-1 ring-inset transition-all duration-200 ${
        state === "busy"
          ? "bg-violet-500/25 ring-violet-300/40"
          : state === "hover"
            ? "scale-[1.03] bg-gradient-to-r from-violet-500/35 to-sky-500/25 ring-violet-300/60"
            : "bg-gradient-to-r from-violet-500/20 to-sky-500/15 ring-violet-400/30"
      }`}
    >
      <SparklesIcon className="h-4 w-4 text-violet-300" />
      <span className="whitespace-nowrap">{state === "busy" ? "Rewriting…" : "Rewrite"}</span>
      <span className="hidden font-normal whitespace-nowrap text-violet-200/50 sm:inline">· {state === "busy" ? "click to stop" : `${words} words`}</span>
    </span>
  );
}

/** Collapsed "now playing" pill. */
export function MediaPill({ playing = true, art = "from-pink-500 to-amber-400" }: { playing?: boolean; art?: string }) {
  return (
    <span className="flex shrink-0 items-center gap-1 rounded-lg bg-white/[0.03] p-0.5 pr-1 ring-1 ring-inset ring-white/[0.05]">
      <span className={`h-6 w-6 shrink-0 rounded-md bg-gradient-to-br ${art}`} />
      <span className="hidden max-w-[130px] flex-col px-1.5 leading-tight md:flex">
        <span className="truncate font-medium text-zinc-100">Midnight Drive</span>
        <span className="truncate text-[0.85em] text-zinc-500">Neon Coast</span>
      </span>
      <span className="flex h-7 w-7 items-center justify-center text-zinc-300">
        <PrevIcon className="h-3.5 w-3.5" />
      </span>
      <span className="flex h-7 w-7 items-center justify-center text-zinc-300">
        {playing ? <PauseIcon className="h-3.5 w-3.5" /> : <PlayIcon className="h-3.5 w-3.5" />}
      </span>
      <span className="flex h-7 w-7 items-center justify-center text-zinc-300">
        <NextIcon className="h-3.5 w-3.5" />
      </span>
    </span>
  );
}

const TYPE_STYLES = {
  code: ["</>", "text-sky-300 bg-sky-400/10 ring-sky-400/20"],
  json: ["{ }", "text-amber-300 bg-amber-400/10 ring-amber-400/20"],
  sql: ["SQL", "text-emerald-300 bg-emerald-400/10 ring-emerald-400/20"],
  url: ["URL", "text-blue-300 bg-blue-400/10 ring-blue-400/20"],
  error: ["ERR", "text-rose-300 bg-rose-400/10 ring-rose-400/20"],
  color: ["●", "text-fuchsia-300 bg-fuchsia-400/10 ring-fuchsia-400/20"],
  text: ["Aa", "text-zinc-300 bg-zinc-400/10 ring-zinc-400/20"],
  image: ["IMG", "text-teal-300 bg-teal-400/10 ring-teal-400/20"],
} as const;
export type ClipType = keyof typeof TYPE_STYLES;

export function TypeGlyph({ type }: { type: ClipType }) {
  const [short, cls] = TYPE_STYLES[type];
  return (
    <span className={`inline-flex h-6 w-9 shrink-0 items-center justify-center rounded-md font-mono text-[10px] font-semibold ring-1 ring-inset ${cls}`}>
      {short}
    </span>
  );
}
