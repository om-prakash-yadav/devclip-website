import { Tour } from "./Tour";
import {
  ClipboardList,
  Sparkles,
  Sprout,
  Images,
  CalendarDays,
  Settings2,
  ArrowUpRight,
} from "lucide-react";
import { REPO_URL } from "../site";
import type { Story } from "../stories";

export function Hero() {
  return (
    <section className="hero wrap">
      <h1>
        Your Windows clipboard,
        <br />
        <em>always within reach.</em>
      </h1>
      <p>
        Watch three clips fly into a draft, or click any clip in the bar to try
        it yourself.
      </p>
      <Tour scenes={["paste"]} />
    </section>
  );
}

const demos = [
  {
    id: "history",
    icon: ClipboardList,
    title: "Remember the project, forget the URL.",
    description:
      "Open history with Ctrl + Shift + V. Filter by type, date or pins, search for part of a link and press Enter to paste it.",
    scenes: ["history"],
  },
  {
    id: "ai",
    icon: Sparkles,
    title: "From a rough draft to a clear next step.",
    description:
      "Polish a selection in place, or open AI actions with Tab to extract tasks from copied notes. The app uses your provider key. These demos use scripted replies.",
    scenes: ["rewrite", "tasks"],
  },
  {
    id: "images",
    icon: Images,
    title: "Resize the batch in one go.",
    description:
      "Select screenshots in File Explorer. Open Image tools, adjust the scale and export copies in one of 14 formats. You can also make a PDF or ZIP.",
    scenes: ["images"],
  },
  {
    id: "focus",
    icon: Sprout,
    title: "Give your focus time to grow.",
    description:
      "Start a 5, 15, 25 or 50 minute session. Your tree grows in the bar and flowers when you finish. See a five-minute session in seconds.",
    scenes: ["focus"],
  },
  {
    id: "events",
    icon: CalendarDays,
    title: "Stay in the draft when the next call starts.",
    description:
      "Check your agenda, see a desktop reminder and pause your music without switching apps. Google Calendar is in beta. Sign-in may be limited while Google reviews access.",
    scenes: ["events", "media"],
  },
  {
    id: "settings",
    icon: Settings2,
    title: "Make the bar feel at home.",
    description:
      "Choose a size, edge and monitor. The bar follows your Windows taskbar color, while the clipboard and settings use your app color.",
    scenes: ["settings"],
  },
] as const;
export function Features() {
  return (
    <section id="features" className="features wrap">
      <h2>
        See DevClip <em>in action.</em>
      </h2>
      <p>
        These walkthroughs use DevClip’s real interface with a simulated Windows
        desktop. Your clipboard, files and accounts stay untouched.
      </p>
      {demos.map(({ id, icon: Icon, title, description, scenes }, i) => (
        <article id={id} key={id}>
          <div className="copy">
            <div>
              <Icon />
              {String(i + 1).padStart(2, "0")}
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
            {id === "events" && (
              <a href={REPO_URL + "/blob/main/docs/google-calendar.md"}>
                Set up Calendar <ArrowUpRight size={17} />
              </a>
            )}
          </div>
          <Tour scenes={[...scenes] as Story[]} />
        </article>
      ))}
    </section>
  );
}
