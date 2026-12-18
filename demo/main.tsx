import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Bold,
  Italic,
  Underline,
  Paperclip,
  Minus,
  Square,
  X,
  Folder,
  ChevronRight,
  FileText,
  ArrowLeft,
  LayoutGrid,
  Search,
  Wifi,
  Volume2,
  BatteryFull,
  MousePointer2,
} from "lucide-react";
import { BarApp } from "./devclip/components/bar/BarApp";
import { ClipFlight } from "./devclip/components/ClipFlight";
import { PreviewCard } from "./devclip/components/bar/ClipPreview";
import { CommandPalette } from "./devclip/components/CommandPalette";
import { RewriteOverlay } from "./devclip/components/rewrite/RewriteOverlay";
import { ReminderWindow } from "./devclip/components/Calendar";
import { installGlass } from "./devclip/lib/glass";
import { draft, emit, files, story, subscribe } from "./bridge";
import { direct } from "./tour";
import "./devclip/index.css";
import { AskScreen } from "./devclip/components/AskScreen";
import {
  Tooltips,
  BarTooltip,
  type BarHint,
} from "./devclip/components/Tooltips";
import "./desktop.css";

function useSignal<T>(name: string, initial: T) {
  const [value, set] = useState(initial);
  useEffect(() => subscribe<T>(name, set), [name]);
  return value;
}
function Chrome({ title }: { title: string }) {
  return (
    <div className="title-line">
      {story === "images" ? (
        <Folder fill="#ffd668" stroke="#e9ad2d" />
      ) : (
        <FileText color="#3574d0" />
      )}
      <b>{title}</b>
      <Minus />
      <Square />
      <X />
    </div>
  );
}
function Explorer() {
  const [active, set] = useState(false);
  const output = useSignal<string>("export", "");
  return (
    <div className="work-window explorer">
      <Chrome title="Pictures" />
      <div className="address">
        <ArrowLeft />
        <span>This PC</span>
        <ChevronRight />
        Pictures
        <ChevronRight />
        Launch
      </div>
      <div className="file-area">
        <aside>
          Home
          <br />
          Desktop
          <br />
          Downloads
          <br />
          Documents
          <br />
          <b>Pictures</b>
        </aside>
        <button
          id="batch"
          aria-pressed={active}
          onClick={() => {
            set(!active);
            void emit("selection-changed", active ? null : files);
          }}
        >
          {files.map((f) => (
            <span key={f.name}>
              <img src="/bloom.svg" alt="" />
              {f.name}
            </span>
          ))}
        </button>
      </div>
      <div className="status-line">
        {output
          ? "Sample copies · " + output.toUpperCase()
          : active
            ? "2 items selected"
            : "2 items"}
      </div>
    </div>
  );
}

function Document() {
  const [lines, set] = useState<string[]>([]);
  const [selected, select] = useState(false);
  const replacement = useSignal("replaced", "");
  useEffect(
    () =>
      subscribe<string>("insert", (text) =>
        set((old) => [...old, text].slice(-4)),
      ),
    [],
  );
  const message = story === "rewrite";
  const text = replacement || draft;
  const music = useSignal<{ title: string; artist: string; playing: boolean }>(
    "media-changed",
    { title: "Midnight Drive", artist: "Indigo Sky", playing: true },
  );
  const title = message
    ? "Reply to Maya"
    : story === "tasks"
      ? "Design review"
      : story === "focus"
        ? "Writing sprint"
        : "Project update";
  return (
    <>
      <div className="work-window letter-window">
        <Chrome title={title} />
        <div className="tools">
          <span>Paragraph</span>
          <i />
          <Bold />
          <Italic />
          <Underline />
          <i />
          <Paperclip />
        </div>
        <div className="paper">
          <div className="addressee">
            To <b>Maya Chen</b>
            <span>Design team</span>
          </div>
          <h2>
            {story === "focus" ? "Draft the launch story" : "Homepage review"}
          </h2>
          <div
            className="draft-body"
            role="textbox"
            aria-readonly="true"
            aria-label="Sample message"
          >
            {message ? (
              <span
                id="selection"
                data-selected={selected && !replacement}
                onClick={() => {
                  select(true);
                  void emit("text-selection-changed", {
                    words: text.split(" ").length,
                    chars: text.length,
                    tooLong: false,
                  });
                }}
              >
                {text}
              </span>
            ) : (
              <>
                {story === "history"
                  ? "Here's the link to our project:"
                  : story === "events"
                    ? "I’ll bring the latest designs to our review."
                    : story === "tasks"
                      ? "Here are the follow-ups from today’s meeting:"
                      : "Hi Maya,"}
              </>
            )}
            {lines.map((line, i) => (
              <div className="placed" key={line + i}>
                {line}
              </div>
            ))}
            <span id="caret" />
          </div>
        </div>
      </div>
      {story === "media" && (
        <div className="now">
          <img src="/bloom.svg" alt="" />
          <div>
            <small>{music.playing ? "Now playing" : "Paused"}</small>
            <strong>{music.title}</strong>
            {music.artist}
          </div>
        </div>
      )}
    </>
  );
}

function Desktop() {
  const panel = useSignal("panel", false);

  const screen = useSignal("screen", false);
  const preview = useSignal<
    BarHint | React.ComponentProps<typeof PreviewCard> | null
  >("preview-change", null);
  const [revision, reset] = useState(0);
  useEffect(() => subscribe("overlay-clear", () => reset((x) => x + 1)), []);
  useEffect(() => direct(), []);
  return (
    <>
      <div
        className="desktop-space"
        onPointerDown={() => void emit("panel", false)}
      >
        {story === "screen" ? (
          <img
            className="challenge"
            src="/challenge.svg"
            alt="Coding exercise: find the missing number in [3, 0, 1]"
          />
        ) : story === "images" ? (
          <Explorer />
        ) : (
          <Document />
        )}
      </div>
      <div id="panel" hidden={!panel}>
        <CommandPalette />
      </div>
      <div className="taskbar" aria-hidden>
        <span />
        <div>
          <Search />
          Search
        </div>
        <Folder color="#ebb339" fill="#ffd665" />
        <FileText color="#1478ee" />
        <img src="/favicon.svg" alt="" />
        <LayoutGrid />
        <aside>
          <Wifi />
          <Volume2 />
          <BatteryFull />
          10:32 AM
        </aside>
      </div>
      <div id="app-bar">
        <BarApp />
      </div>
      <Tooltips bar />
      <Tooltips bar={false} />
      {screen && <AskScreen />}
      {preview && "text" in preview ? (
        <BarTooltip hint={preview} />
      ) : (
        preview && (
          <div
            id="preview"
            style={{
              left: Math.max(
                0,
                Math.min(innerWidth - 360, preview.anchor - 180),
              ),
            }}
          >
            <PreviewCard key={preview.clip.id} {...preview} />
          </div>
        )
      )}
      <div id="reminder">
        <ReminderWindow />
      </div>
      <div className="above">
        <RewriteOverlay key={revision} />
        <ClipFlight />
      </div>
      <div id="pointer">
        <MousePointer2
          fill="#1d2337"
          stroke="white"
          strokeWidth={1.45}
          size={35}
        />
      </div>
    </>
  );
}
installGlass();
createRoot(document.getElementById("root")!).render(<Desktop />);
