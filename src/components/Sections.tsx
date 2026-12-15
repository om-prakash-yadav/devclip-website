import { DOWNLOAD_URL, RELEASES_URL, REPO_URL, VERSION } from "../site";
import { ChipIcon, DownloadIcon, EyeOffIcon, GitHubIcon, KeyIcon, Kbd, LockIcon, Logo, Reveal, SectionHeader, SparklesIcon, WindowsIcon } from "./ui";

const STEPS = [
  {
    title: "Install",
    body: "Download the installer and run it. DevClip starts in the tray and docks its bar to the edge of your screen.",
    visual: (
      <span className="flex items-center gap-2 rounded-lg bg-white/[0.05] px-3 py-2 font-mono text-[12px] text-zinc-300">
        <DownloadIcon className="h-4 w-4 text-sky-300" /> DevClip-Setup.exe
      </span>
    ),
  },
  {
    title: "Copy like always",
    body: "Everything you copy is saved, sorted by type and indexed for search, on your PC.",
    visual: (
      <span className="flex gap-1.5">
        <Kbd>Ctrl</Kbd>
        <Kbd>C</Kbd>
      </span>
    ),
  },
  {
    title: "Bring it back",
    body: "Open the palette anywhere, search by meaning, and paste with Enter.",
    visual: (
      <span className="flex gap-1.5">
        <Kbd>Ctrl</Kbd>
        <Kbd>Shift</Kbd>
        <Kbd>V</Kbd>
      </span>
    ),
  },
  {
    title: "Add AI (optional)",
    body: "Paste an API key for the provider you like to turn on Rewrite and AI actions. Groq has a free tier.",
    visual: (
      <span className="flex items-center gap-2 rounded-lg bg-violet-500/10 px-3 py-2 text-[12px] text-violet-200">
        <SparklesIcon className="h-4 w-4" /> AI ready
      </span>
    ),
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader eyebrow="How it works" title="Set up in under a minute">
          No account and no sign-up. Install it, and it starts working.
        </SectionHeader>
        <div className="relative mt-16 grid gap-6 md:grid-cols-4">
          <div className="absolute top-7 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-violet-500/0 via-violet-400/40 to-sky-400/0 md:block" />
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 110} className="relative text-center">
              <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/30 bg-[#110f1c] text-lg font-bold text-violet-200 shadow-[0_0_30px_-6px_rgba(139,92,246,0.6)]">
                {i + 1}
              </div>
              <h3 className="mt-5 text-[17px] font-semibold text-white">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-[240px] text-[14px] leading-relaxed text-zinc-400">{s.body}</p>
              <div className="mt-4 flex justify-center">{s.visual}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const PRIVACY = [
  {
    icon: <LockIcon className="h-5 w-5" />,
    title: "Local-first storage",
    body: "Your history lives in a local database on your PC. There's no DevClip server and no account.",
  },
  {
    icon: <ChipIcon className="h-5 w-5" />,
    title: "On-device search",
    body: "Semantic search uses a small embedding model that runs on your machine. Searching never touches the internet.",
  },
  {
    icon: <KeyIcon className="h-5 w-5" />,
    title: "Keys in Windows' vault",
    body: "AI keys are stored in Windows Credential Manager, not in a file. AI is only called when you ask for it.",
  },
  {
    icon: <EyeOffIcon className="h-5 w-5" />,
    title: "Hidden from screen sharing",
    body: "DevClip's windows don't show up in screenshots, recordings or meetings, so your clipboard stays yours.",
  },
];

export function Privacy() {
  return (
    <section id="privacy" className="relative overflow-hidden py-28">
      <div className="glow top-20 right-0 h-[360px] w-[460px] bg-emerald-500/[0.07]" />
      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeader
          eyebrow="Privacy"
          title={
            <>
              Private <span className="text-gradient">by design</span>
            </>
          }
        >
          A clipboard sees passwords, messages and code. DevClip keeps all of it on your machine.
        </SectionHeader>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PRIVACY.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <div className="h-full rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300 ring-1 ring-inset ring-emerald-400/20">
                  {p.icon}
                </span>
                <h3 className="mt-4 text-[16px] font-semibold text-white">{p.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-zinc-400">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const PROVIDERS = [
  { name: "Groq", note: "free tier" },
  { name: "OpenAI" },
  { name: "Anthropic" },
  { name: "Google Gemini" },
  { name: "OpenRouter", note: "hundreds of models" },
];

export function Providers() {
  return (
    <section className="py-16">
      <Reveal className="mx-auto max-w-4xl px-5 text-center">
        <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-zinc-500">Bring your own AI</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {PROVIDERS.map((p) => (
            <span key={p.name} className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] px-5 py-3 text-[15px] font-semibold text-zinc-200">
              {p.name}
              {p.note && <span className="text-[12px] font-normal text-zinc-500">{p.note}</span>}
            </span>
          ))}
        </div>
        <p className="mt-5 text-[14px] text-zinc-500">Pick a provider and a model in Settings. Switch any time.</p>
      </Reveal>
    </section>
  );
}

export function DownloadCta() {
  return (
    <section id="download" className="relative overflow-hidden px-5 py-28">
      <Reveal>
        <div className="border-gradient relative mx-auto max-w-4xl overflow-hidden rounded-[28px] px-6 py-16 text-center sm:px-12">
          <div className="glow -top-24 left-1/2 h-[300px] w-[600px] -translate-x-1/2 bg-violet-600/30" />
          <div className="relative">
            <Logo className="mx-auto h-14 w-14 drop-shadow-[0_8px_30px_rgba(139,92,246,0.6)]" />
            <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Make your clipboard <span className="text-gradient">smart</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-[17px] text-zinc-400">Free for Windows. Installs in seconds, works right away.</p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={DOWNLOAD_URL} className="btn-primary flex h-13 items-center gap-2.5 rounded-xl px-7 py-3.5 text-[16px] font-semibold text-white">
                <WindowsIcon className="h-4 w-4" />
                Download for Windows
              </a>
              <a
                href={REPO_URL}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-3.5 text-[15px] font-medium text-zinc-200 transition-colors hover:bg-white/[0.07]"
              >
                <GitHubIcon className="h-4 w-4" />
                View source
              </a>
            </div>
            <p className="mt-5 text-[13px] text-zinc-500">
              v{VERSION} · Windows 10 & 11 (64-bit) ·{" "}
              <a href={RELEASES_URL} className="underline decoration-zinc-700 underline-offset-4 hover:text-zinc-300">
                All releases
              </a>
            </p>
            <p className="mx-auto mt-6 max-w-xl rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-[12.5px] leading-relaxed text-zinc-500">
              Windows SmartScreen may warn you because the installer isn't code-signed yet. Choose <b className="text-zinc-400">More info</b> →{" "}
              <b className="text-zinc-400">Run anyway</b>.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-[13px] text-zinc-500 sm:flex-row">
        <span className="flex items-center gap-2">
          <Logo className="h-5 w-5" />
          <span className="font-semibold text-zinc-300">DevClip</span>
          <span>· © {new Date().getFullYear()}</span>
        </span>
        <span className="flex items-center gap-5">
          <a href={REPO_URL} className="hover:text-zinc-300">GitHub</a>
          <a href={RELEASES_URL} className="hover:text-zinc-300">Releases</a>
          <span>Built with Tauri, Rust & React</span>
        </span>
      </div>
    </footer>
  );
}
