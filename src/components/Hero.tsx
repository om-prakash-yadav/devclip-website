import { useState } from "react";
import {
  CalendarDays,
  Check,
  ClipboardList,
  Link2,
  Music2,
  Paperclip,
  Pin,
  Search,
  Settings,
  SlidersHorizontal,
  Sparkles,
  Sprout,
  X,
} from "lucide-react";

const clips = [
  { icon: "Aa", text: "Design review moved to 3 PM", age: "now" },
  { icon: <Link2 />, text: "devclip-two.vercel.app", age: "2 min" },
  { icon: <i />, text: "#7357FF", age: "5 min" },
  { icon: "</>", text: "npm run build", age: "12 min" },
];

export function DesktopScene() {
  const [selected, select] = useState(0);
  const [rewrite, setRewrite] = useState(false);
  const [pasted, setPasted] = useState(false);
  function paste(n: number) {
    select(n);
    setPasted(true);
    setRewrite(false);
  }
  return (
    <div
      className="desktop"
      aria-label="Interactive DevClip example with sample clips"
    >
      <div className="palette mock">
        <div className="search">
          <Search /> Search clipboard <SlidersHorizontal />
        </div>
        <div className="rowtitle">
          Recent <span>Ctrl + Shift + V</span>
        </div>
        {clips.map((c, i) => (
          <button
            key={c.text}
            aria-pressed={selected === i}
            onClick={() => paste(i)}
          >
            <b>{c.icon}</b>
            {c.text}
            <small>{c.age}</small>
            {!i && <Pin />}
          </button>
        ))}
      </div>
      <div className="note mock">
        <div className="note-head">
          <span className="avatar">JD</span>
          <strong>Team updates</strong>
          <span>—</span>
          <X />
        </div>
        <div
          className="note-text"
          aria-live="polite"
          key={selected + String(rewrite) + String(pasted)}
        >
          <span>
            {rewrite
              ? "Hi team, our design review has moved to 3 PM. See you then!"
              : pasted
                ? clips[selected].text
                : "hey team, design review moved to 3pm. see you then!"}
          </span>
        </div>
        <div className="note-foot">
          <Paperclip />
          <button
            onClick={() => {
              setPasted(false);
              setRewrite(!rewrite && !pasted);
            }}
          >
            {rewrite ? <Check /> : <Sparkles />}
            {pasted
              ? "Restore draft"
              : rewrite
                ? "Undo rewrite"
                : "Rewrite with AI"}
          </button>
        </div>
      </div>
      <div className="callout">
        Try a clip
        <svg
          viewBox="0 0 62 46"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="2"
        >
          <path d="M56 2Q12 1 7 40M1 28L7 41L19 32" />
        </svg>
      </div>
      <div className="dock">
        <ClipboardList />
        {clips.slice(0, 3).map((c, i) => (
          <button key={c.text} onClick={() => paste(i)}>
            <b>{c.icon}</b>
            <span>{c.text}</span>
          </button>
        ))}
        <Sprout />
        <CalendarDays />
        Events
        <span className="media">
          <Music2 /> Night Drive　 Ⅱ
        </span>
        <Settings />
      </div>
      <div className="taskbar" aria-hidden>
        <span className="windows" />
        <div>
          <Search /> Search
        </div>
        <i />
        <i />
        <i />
        <i />
        <i />
        <small>10:32 AM</small>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero wrap">
      <h1>
        Your Windows clipboard,
        <br />
        <em>always within reach.</em>
      </h1>
      <p>
        Paste recent clips, rewrite text and manage your day from one slim bar
        above your taskbar.
      </p>
      <DesktopScene />
    </section>
  );
}
