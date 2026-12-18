import { useEffect, useRef, useState } from "react";
import { Expand, Shrink, MousePointer2, RotateCcw, Play } from "lucide-react";
import { examples, isExample } from "../examples";
import { stories, type Story } from "../stories";

type Mode = "opening" | "playing" | "manual" | "ended" | "failed" | "still";
const prefersStill = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export function Tour({ scenes }: { scenes: Story[] }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const [scene, choose] = useState(
    () =>
      scenes.find(
        (s) =>
          isExample(s) &&
          s === new URLSearchParams(location.search).get("example"),
      ) ?? scenes[0],
  );
  const [reading, read] = useState(false);
  const [run, reset] = useState(0);
  const [mode, setMode] = useState<Mode>("opening");
  const [caption, say] = useState("");
  const [angle, aim] = useState("start");
  const [visible, show] = useState(false);
  const [inView, activate] = useState(false);
  const [expanded, expand] = useState(false);
  const [scale, zoom] = useState(1);
  const [playingAll, sequence] = useState(
    () =>
      !isExample(scene) || !new URLSearchParams(location.search).has("example"),
  );
  const [ready, loaded] = useState(false);
  const explicit = useRef(false);

  function start(next: Story, manual = true) {
    explicit.current = manual;
    if (manual) sequence(false);
    if (manual && isExample(next)) {
      const url = new URL(location.href);
      url.searchParams.set("example", next);
      url.hash = "screen";
      history.replaceState(history.state, "", url);
    }
    read(false);
    choose(next);
    setMode("opening");
    aim("start");
    say("");
    loaded(false);
    reset((r) => r + 1);
  }
  function send(value: string) {
    frame.current?.contentWindow?.postMessage(value, location.origin);
  }
  useEffect(() => {
    const area = screen.current!;
    const resize = new ResizeObserver(([entry]) =>
      zoom(
        Math.min(
          entry.contentRect.width / 1160,
          entry.contentRect.height / 710,
        ),
      ),
    );
    resize.observe(area);
    const watch = new IntersectionObserver(
      ([entry]) => {
        show(entry.isIntersecting);
        activate(
          entry.intersectionRatio >= 0.85 ||
            entry.intersectionRect.height >= innerHeight * 0.62,
        );
      },
      { threshold: Array.from({ length: 51 }, (_, i) => i / 50) },
    );
    watch.observe(area);
    function receive(e: MessageEvent) {
      if (
        e.origin !== location.origin ||
        e.source !== frame.current?.contentWindow ||
        !e.data?.tour
      )
        return;
      const { state, caption } = e.data;
      if (state === "ready") {
        loaded(true);
        return;
      }
      if (state === "ended" || state === "failed" || state === "manual") {
        setMode(state);
        aim("flat");
        if (state === "manual") sequence(false);
        return;
      }
      aim(state);
      say(caption);
      setMode("playing");
    }
    function full() {
      expand(document.fullscreenElement === host.current);
    }
    window.addEventListener("message", receive);
    document.addEventListener("fullscreenchange", full);
    return () => {
      resize.disconnect();
      watch.disconnect();
      window.removeEventListener("message", receive);
      document.removeEventListener("fullscreenchange", full);
    };
  }, []);
  useEffect(() => {
    if (!visible) {
      loaded(false);
      setMode("opening");
      say("");
      aim("start");
      return;
    }
    if (!ready || (!inView && !explicit.current)) return;
    if (prefersStill() && !explicit.current) {
      setMode("still");
      aim("flat");
      return;
    }
    send("play");
  }, [visible, ready, inView]);
  const index = scenes.indexOf(scene);
  const next =
    playingAll && index < scenes.length - 1 ? scenes[index + 1] : null;
  useEffect(() => {
    if (mode !== "ended" || !inView || !next) return;
    const t = setTimeout(
      () => start(next, false),
      isExample(next) ? 7000 : 2200,
    );
    return () => clearTimeout(t);
  }, [mode, inView, next]);
  const [label, title, summary] = stories[scene];
  const playing = mode === "playing";
  const status =
    mode === "manual"
      ? "Try the controls with sample data."
      : mode === "failed"
        ? "Replay the demo or try the controls."
        : mode === "ended"
          ? next
            ? "Up next · " + stories[next][0]
            : "Try it yourself or replay the steps."
          : caption || title;
  return (
    <div
      className="tour"
      ref={host}
      data-angle={angle}
      data-scene={scene}
      data-mode={mode}
    >
      {isExample(scene) && (
        <>
          <div className="scene-label">
            Try an example <span>Sample answers · No screen access</span>
          </div>
          <div
            className="examples"
            role="group"
            aria-label="Ask screen examples"
          >
            {scenes.map((s) => (
              <button
                key={s}
                aria-pressed={s === scene}
                onClick={() => start(s)}
              >
                {stories[s][0]}
              </button>
            ))}
          </div>
        </>
      )}
      <div className="tour-stage" ref={screen}>
        <div className="scene-light" />
        <div
          className="scaler"
          style={{ transform: "translate(-50%,-50%) scale(" + scale + ")" }}
        >
          <div className="camera">
            <div className="shell">
              {visible && (
                <iframe
                  ref={frame}
                  key={run}
                  src={"/demo.html?scene=" + scene}
                  title={"DevClip · " + label}
                  allow="clipboard-read 'none'; clipboard-write 'none'"
                />
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="playback">
        <div className="transport">
          {playing && (
            <button
              data-label="Take control"
              aria-label="Take control"
              onClick={() => send("manual")}
            >
              <MousePointer2 />
            </button>
          )}
          <button
            data-label={"Replay " + label}
            aria-label={"Replay " + label}
            onClick={() => start(scene)}
          >
            {mode === "still" ? <Play /> : <RotateCcw />}
          </button>
          {document.fullscreenEnabled && (
            <button
              data-label={expanded ? "Exit full screen" : "Full screen"}
              aria-label={expanded ? "Exit full screen" : "Full screen"}
              onClick={() => {
                if (expanded) void document.exitFullscreen();
                else void host.current?.requestFullscreen();
              }}
            >
              {expanded ? <Shrink /> : <Expand />}
            </button>
          )}
        </div>
        <p key={status} className="caption">
          <span />
          {status}
        </p>
      </div>
      {!isExample(scene) && scenes.length > 1 && (
        <div className="picker" role="group" aria-label="Choose a walkthrough">
          {scenes.map((s) => (
            <button key={s} aria-pressed={scene === s} onClick={() => start(s)}>
              {stories[s][0]}
            </button>
          ))}
        </div>
      )}
      {isExample(scene) && !expanded && (
        <div className="reading">
          <button
            aria-expanded={reading}
            onClick={() => {
              read(!reading);
              sequence(false);
            }}
          >
            {reading ? "Hide" : "Read"} sample answer {reading ? "−" : "+"}
          </button>
          {reading && (
            <div className="takeaway">
              <strong>{examples[scene].question}</strong>
              {scene === "screen"
                ? "Subtract the sum of the array from the expected total. For [3, 0, 1], the missing number is 6 − 4 = 2."
                : examples[scene].answer.replaceAll("**", "")}
            </div>
          )}
        </div>
      )}
      {expanded && <p>{summary}</p>}
    </div>
  );
}
