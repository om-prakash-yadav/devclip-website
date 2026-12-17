import { useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  ClipboardList,
  Image,
  Music2,
  Pause,
  Play,
  Search,
  Sprout,
} from "lucide-react";
import { Landscape } from "./Landscape";
import { REPO_URL } from "../site";

const items = [
  ["Link", "devclip-two.vercel.app"],
  ["Text", "Design review moved to 3 PM"],
  ["Code", "npm run build"],
  ["Color", "#7357FF"],
  ["Link", "github.com/om-prakash-yadav/devclip"],
];

function History() {
  const [type, set] = useState("All");
  const [query, search] = useState("");
  const list = items.filter(
    ([category, body]) =>
      (type === "All" || type === category) &&
      body.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <div className="sample history">
      <label>
        <Search />
        <input
          aria-label="Search sample history"
          placeholder="Search sample history"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
      </label>
      <div className="chips">
        {["All", "Text", "Link", "Code", "Color"].map((t) => (
          <button key={t} aria-pressed={type === t} onClick={() => set(t)}>
            {t}
          </button>
        ))}
      </div>
      {list.map(([c, b]) => (
        <div className="match" key={b}>
          <small>{c}</small>
          <span>{b}</span>
        </div>
      ))}
      {!list.length && <p>No matching clips. Try another filter.</p>}
    </div>
  );
}

function ImageTools() {
  const [size, set] = useState(75);
  const [format, choose] = useState("WebP");
  return (
    <div className="sample resize">
      <div>
        <img
          src="/bloom.svg"
          alt="Abstract desktop wallpaper"
          style={{ width: size + "%" }}
        />
      </div>
      <label>
        Scale <strong>{size}%</strong>
        <input
          type="range"
          min="10"
          max="100"
          step="5"
          value={size}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      <div className="output">
        <span>
          {size * 24} × {size * 12} px
        </span>
        <select
          aria-label="Example image format"
          value={format}
          onChange={(e) => choose(e.target.value)}
        >
          {["WebP", "PNG", "JPG", "AVIF", "TIFF"].map((f) => (
            <option key={f}>{f}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

function Grove() {
  const [growth, set] = useState(76);
  return (
    <div className="grove">
      <Landscape progress={growth / 100} paused={false} />
      <label>
        Tree growth{" "}
        <input
          aria-label="Preview tree growth"
          type="range"
          min="0"
          max="100"
          value={growth}
          onChange={(e) => set(+e.target.value)}
        />
        {growth}%
      </label>
    </div>
  );
}

function Day() {
  const [playing, play] = useState(true);
  return (
    <div className="day">
      <div className="sample event">
        <strong>
          <CalendarDays /> Events
        </strong>
        <div>
          Design review <small>3:00 PM</small>
        </div>
        <div>
          Team check-in <small>4:30 PM</small>
        </div>
      </div>
      <div className="sample song">
        <img alt="" src="/bloom.svg" />
        <div>
          <strong>Night Drive</strong>
          <span className="bars" data-playing={playing}>
            {Array.from({ length: 24 }, (_, i) => (
              <i key={i} style={{ animationDelay: -i * 0.16 + "s" }} />
            ))}
          </span>
        </div>
        <button
          aria-label={playing ? "Pause animation" : "Play animation"}
          onClick={() => play(!playing)}
        >
          {playing ? <Pause /> : <Play />}
        </button>
      </div>
    </div>
  );
}

export function ContextBar() {
  return (
    <section className="features wrap" id="features">
      <h2>
        One bar for <em>everyday work.</em>
      </h2>
      <p>DevClip changes with what you select. Try the previews below.</p>
      <article>
        <div className="canvas purple">
          <History />
        </div>
        <div className="copy">
          <ClipboardList />
          <h3>Find the link you copied yesterday.</h3>
          <p>
            Press <kbd>Ctrl + Shift + V</kbd> to search local history. Filter by
            type, date, pins or sensitive content. Hover over one of your last
            three clips for a preview, then click to paste.
          </p>
        </div>
      </article>
      <article>
        <div className="canvas coral">
          <ImageTools />
        </div>
        <div className="copy">
          <Image />
          <h3>Resize a whole folder of screenshots.</h3>
          <p>
            Select images in File Explorer and open Image tools in the bar.
            Adjust the scale, choose from 14 output formats or combine images
            into a PDF. DevClip saves new files beside the originals.
          </p>
        </div>
      </article>
      <article id="focus">
        <div className="canvas forest">
          <Grove />
        </div>
        <div className="copy">
          <Sprout />
          <h3>Grow a tree while you focus.</h3>
          <p>
            Choose 5, 15, 25 or 50 minutes in Focus Grove. Close the panel and
            watch the little tree in your bar grow. Each finished session adds a
            tree to your daily count.
          </p>
          <p>Drag the slider to see it bloom.</p>
        </div>
      </article>
      <article>
        <div className="canvas blue">
          <Day />
        </div>
        <div className="copy">
          <Music2 />
          <h3>Keep your next meeting in sight.</h3>
          <p>
            Connect Google Calendar for an agenda and desktop reminders. Pause
            music, skip a song or seek through a track from the same bar when
            your player supports it.
          </p>
          <a href={REPO_URL + "/blob/main/docs/google-calendar.md"}>
            Set up Google Calendar <ArrowRight />
          </a>
        </div>
      </article>
    </section>
  );
}
