import { ChevronDown } from "lucide-react";
import { Brand, DownloadButton } from "./ui";
import { VERSION, REPO_URL, RELEASES_URL } from "../site";

const faq = [
  [
    "Can I use Ask screen today?",
    "Try the interactive preview here with five sample screens and scripted replies. The current Windows installer does not include Ask screen yet. In the development build, add your Groq key, review the capture and choose Ask Groq to send the preview and prompt. Crop out private information first.",
  ],
  [
    "Is DevClip free?",
    "Yes. Clipboard history, image tools, media controls and Focus Grove work without a DevClip account. Optional AI features use your own provider key and may incur charges.",
  ],
  [
    "What stays on my PC?",
    "History is stored locally in SQLite. DevClip masks recognized secrets, but detection can miss sensitive data. Pause capture from the tray before copying something private. AI actions send the content used for that action to your chosen provider.",
  ],
  [
    "Do I need a Google account?",
    "Only for the optional Calendar beta. Choose Settings → Calendar → Connect Google and review both read-only permissions. Google verification is pending, so sign-in may show a warning or be unavailable. You can preview reminders without connecting.",
  ],
  [
    "Can I move the bar?",
    "Yes. In Settings → Bar, choose a screen, edge and size. The bar follows your Windows taskbar color mode. Clipboard history and Settings follow your Windows app color mode.",
  ],
  [
    "How do I install it?",
    "Download the x64 installer for Windows 10 or 11. An MSI and SHA-256 checksums are also available on GitHub Releases. The installer is unsigned. Check the file against the published checksum before running it.",
  ],
];

export function Sections() {
  return (
    <>
      <section id="faq" className="faq wrap">
        <h2>Frequently asked questions</h2>
        {faq.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <ChevronDown />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
      <section className="cta">
        <h2>
          Make room for <em>better work.</em>
        </h2>
        <DownloadButton />
        <a href={RELEASES_URL + "/latest"}>
          v{VERSION} · Windows 10 &amp; 11 · x64 · MSI &amp; checksums ↗
        </a>
      </section>
      <footer className="wrap">
        <Brand />
        <div>
          <a href="/privacy.html">Privacy policy</a>
          <a href={REPO_URL}>GitHub</a>
          <a href={REPO_URL + "#readme"}>Documentation</a>
          <a href={REPO_URL + "/issues"}>Report an issue</a>
          <a href={RELEASES_URL}>Releases</a>
        </div>
      </footer>
    </>
  );
}
