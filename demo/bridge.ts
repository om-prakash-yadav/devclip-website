// In-memory implementation of DevClip's IPC boundary for the public tour.
// No Web Clipboard, shell, file, account, media-session or provider access.
import type {
  ClipSummary,
  MediaCommand,
  MediaState,
  BarContext,
  ClipFilters,
  PaletteView,
  AiRequest,
  RewriteMode,
  GeneralSettings,
} from "./devclip/lib/types";
import { sampleFrame, cancelScreen, reply, Channel } from "./screen";
export { Channel };
import { names, type Story } from "../src/stories";

export const story: Story =
  names.find((s) => s === new URLSearchParams(location.search).get("scene")) ??
  "paste";
export const pause = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));
export const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const tell = (state: string, caption?: string) =>
  parent.postMessage({ tour: true, state, caption }, location.origin);
export type UnlistenFn = () => void;
const bus = new EventTarget();
export function subscribe<T>(
  name: string,
  fn: (payload: T) => void,
): UnlistenFn {
  const handler = (e: Event) => fn((e as CustomEvent<T>).detail);
  bus.addEventListener(name, handler);
  return () => bus.removeEventListener(name, handler);
}
export async function listen<T>(name: string, cb: (e: { payload: T }) => void) {
  return subscribe<T>(name, (payload) => cb({ payload }));
}
export async function emit(name: string, payload?: unknown) {
  bus.dispatchEvent(new CustomEvent(name, { detail: payload }));
}
export async function emitTo(_window: string, name: string, payload: unknown) {
  await emit(name, payload);
}
export const draft =
  "hey maya can u review the homepage by friday? let me know if anything needs changes";
export const notes =
  "Design review · Thursday\nMaya to review the homepage by Friday. Sam to export the screenshots today. Send the final link to the team on Monday.";
const sample: Array<[number, ClipSummary["contentType"], string]> = [
  [1, "color", "#7357FF"],
  [2, "url", "https://devclip-two.vercel.app"],
  [3, "plain_text", "The new homepage is ready for review."],
  [4, "plain_text", notes],
  [5, "code", "const accent = '#7357FF';"],
  [6, "url", "https://github.com/om-prakash-yadav/devclip"],
  [7, "email", "maya@example.com"],
  [8, "json", '{ "version": "0.2.0", "platform": "Windows" }'],
  [9, "command", "npm run build"],
  [10, "image", "Image 1920 × 960"],
];
if (story === "tasks") sample.unshift(...sample.splice(3, 1));
let clips = sample.map(([id, contentType, content], i) => ({
  id,
  contentType,
  content,
  preview: content.replaceAll("\n", " "),
  isSensitive: false,
  findings: [],
  redacted: false,
  kind: id === 10 ? "image" : "text",
  charCount: content.length,
  lineCount: content.split("\n").length,
  createdAt: Date.now() - i * i * 540000,
  pinned: id === 5,
  image: id === 10 ? "/bloom.svg" : null,
  thumb: id === 10 ? "/bloom.svg" : null,
}));
export const files = ["Homepage.png", "Color study.png"].map((name) => ({
  name,
  path: "Pictures\\" + name,
  ext: "png",
  isDir: false,
}));
export const meetings = [
  "Design review",
  "Sprint planning",
  "Homepage launch",
  "Customer feedback",
].map((title, i) => ({
  id: String(i),
  title,
  start: Math.floor(Date.now() / 1000) + [600, 5400, 86400, 172800][i],
  allDay: false,
  calendar: i % 2 ? "Studio" : "Product",
}));
const tracks = [
  ["Midnight Drive", "Indigo Sky"],
  ["Slow Bloom", "Nova Lane"],
  ["Blue Hour", "West Coast"],
];
let song = 0;
let media: MediaState = {
  title: tracks[0][0],
  artist: tracks[0][1],
  app: "Music",
  playing: true,
  positionMs: 65000,
  durationMs: 215000,
  thumb: "/bloom.svg",
  canNext: true,
  canPrevious: true,
  canSeek: true,
  canPlayPause: true,
  rateMilli: 1000,
};
let readAt = Date.now();
function play(command: MediaCommand) {
  if (media.playing)
    media.positionMs = Math.min(
      media.durationMs!,
      media.positionMs! + Date.now() - readAt,
    );
  readAt = Date.now();
  if (typeof command === "object") media.positionMs = command.seek;
  else if (command === "play_pause") media.playing = !media.playing;
  else {
    song =
      (song + (command === "next" ? 1 : tracks.length - 1)) % tracks.length;
    [media.title, media.artist] = tracks[song];
    media.positionMs = 0;
  }
  void emit("media-changed", { ...media });
}
let settings: GeneralSettings = {
  barSize: "large",
  barEdge: "bottom",
  barEnabled: true,
  historyLimit: 5000,
  barMonitor: null,
  captureProtection: true,
};
const context: BarContext = {
  media: story === "media" || story === "paste" ? media : null,
  selection: null,
  text: null,
};
const prefs = {
  enabled: true,
  minutes: 10,
  includeShared: false,
  allDay: false,
};
function open(view: PaletteView) {
  void emit("preview-change", null);
  void emit("panel", true);
  void emit("palette-shown", view);
}
const hide = () => emit("panel", false);
function move(id: number) {
  const clip = clips.find((c) => c.id === id);
  if (!clip) return;
  clips = [
    { ...clip, createdAt: Date.now() },
    ...clips.filter((c) => c !== clip),
  ];
  void emit("clips-changed", id);
  return clip;
}
async function paste(id: number, animate: boolean) {
  const target = document.querySelector("#caret")?.getBoundingClientRect();
  const source = document
    .querySelector('[data-clip-id="' + id + '"]')
    ?.getBoundingClientRect();
  const clip = clips.find((c) => c.id === id);
  if (!clip) return false;
  await hide();
  if (animate && target && source && !reduced) {
    const center = (r: DOMRect) => [
      (r.x + r.width / 2) * devicePixelRatio,
      (r.y + r.height / 2) * devicePixelRatio,
    ];
    await new Promise<void>((resolve) => {
      const stop = subscribe("demo-landed", () => {
        stop();
        clearTimeout(limit);
        resolve();
      });
      const limit = window.setTimeout(() => {
        stop();
        resolve();
      }, 1000);
      void emit("clip-flight", {
        from: center(source),
        to: center(target),
        label: clip.content.slice(0, 26),
        done: "demo-landed",
      });
    });
  }
  move(id);
  if (target) await emit("insert", clip.image ? "[Image]" : clip.content);
  return !!target;
}
let rewriteId = 0;
async function rewrite(mode: RewriteMode) {
  const line = document.querySelector("#selection");
  if (!line) return "unchanged";
  const id = ++rewriteId;
  const rects = Array.from(line.getClientRects(), (r) => [
    r.x,
    r.y,
    r.width,
    r.height,
  ]);
  const text = {
    polish:
      "Hey Maya, can you review the homepage by Friday? Let me know if anything needs changes.",
    professional:
      "Hi Maya, could you review the homepage by Friday and share any changes you recommend?",
    shorten: "Maya, please review the homepage by Friday.",
    bullets: "• Review the homepage by Friday.\n• Send any requested changes.",
  }[mode];
  await emit("rewrite-overlay", {
    kind: "start",
    id,
    rects,
    scale: 1,
    pillBelow: true,
  });
  for (const token of text.split(/(?<=\s)/)) {
    await pause(reduced ? 0 : 85);
    if (id !== rewriteId) return "cancelled";
    await emit("rewrite-overlay", { kind: "delta", id, text: token });
  }
  await emit("rewrite-overlay", { kind: "applying", id });
  await pause(360);
  if (id !== rewriteId) return "cancelled";
  await emit("replaced", text);
  await emit("text-selection-changed", null);
  await emit("rewrite-overlay", { kind: "done", id, changed: true });
  setTimeout(() => {
    if (id === rewriteId) void emit("overlay-clear");
  }, 1400);
  return "rewritten";
}
let aiId = "";
async function answer({ requestId, action }: AiRequest) {
  aiId = requestId;
  const stream = (kind: string, text?: string) =>
    emit("ai-stream", {
      requestId,
      kind,
      text,
      provider: "groq",
      model: "Demo",
      maskedSecrets: 0,
    });
  await stream("started");
  const result =
    action === "tasks"
      ? "### Design review\n\n- **Today** · Sam exports screenshots.\n- **Friday** · Maya reviews the homepage.\n- **Monday** · Send the final link to the team."
      : "This preview includes the Extract tasks example. In DevClip, add a provider key to try all AI actions.";
  for (const text of result.match(/.{1,6}|\n/g) ?? []) {
    await pause(reduced ? 0 : 64);
    if (aiId !== requestId) return;
    await stream("delta", text);
  }
  await stream("done");
}
async function preview() {
  const img = new Image();
  img.src = "/bloom.svg";
  await img.decode();
  const c = document.createElement("canvas");
  c.width = 600;
  c.height = 300;
  c.getContext("2d")?.drawImage(img, 0, 0, 600, 300);
  return [1920, 960, c.toDataURL().split(",")[1]];
}
type Args = {
  show: boolean;
  question: string;
  output: Channel<string>;
  id: number;
  query: string;
  filters: ClipFilters & { since: number };
  limit: number;
  view: PaletteView;
  motion: boolean;
  command: MediaCommand;
  mode: RewriteMode;
  request: AiRequest;
  settings: GeneralSettings;
  text: string;
  paste: boolean;
  action: string | { export: { format: string } };
};
async function route(name: string, a: Args) {
  switch (name) {
    case "open_screen":
      return emit("screen", true);
    case "screen_frame":
      return sampleFrame();
    case "screen_visible":
      if (!a.show) cancelScreen();
      return emit("screen", a.show);
    case "ask_screen":
      return reply(a.question, a.output);
    case "get_general_settings":
      return settings;
    case "save_general_settings":
      settings = a.settings;
      await emit("bar-layout", { edge: "bottom", size: settings.barSize });
      return settings;
    case "list_monitors":
      return [{ name: "Demo desktop", width: 1920, height: 1080 }];
    case "get_ai_settings":
      return {
        settings: { provider: "groq", models: { groq: "Demo" } },
        keys: {},
        keychainError: "Provider keys are disabled on this demo desktop.",
      };
    case "get_bar_context":
      return context;
    case "search_clips": {
      const f = a.filters;
      return clips
        .filter(
          (c) =>
            c.content.toLowerCase().includes(a.query.toLowerCase()) &&
            (!f ||
              ((!f.types.length || f.types.includes(c.contentType)) &&
                (!f.pinned || c.pinned) &&
                (!f.sensitive || c.isSensitive) &&
                (!f.since || c.createdAt >= f.since))),
        )
        .slice(0, a.limit);
    }
    case "get_clip":
      return clips.find((c) => c.id === a.id);
    case "list_pinned":
      return clips.filter((c) => c.pinned);
    case "toggle_pin": {
      const c = clips.find((c) => c.id === a.id);
      if (c) c.pinned = !c.pinned;
      return c?.pinned;
    }
    case "delete_clip":
      clips = clips.filter((c) => c.id !== a.id);
      await emit("clips-changed", a.id);
      return true;
    case "open_palette":
      return open(a.view);
    case "hide_palette":
      return hide();
    case "bar_paste":
      return paste(a.id, a.motion);
    case "paste_clip":
      return paste(a.id, false);
    case "copy_clip":
      move(a.id);
      return hide();
    case "paste_text":
      if (a.paste) await emit("insert", a.text);
      return hide();
    case "rewrite_selection":
      return rewrite(a.mode);
    case "cancel_rewrite":
      rewriteId++;
      return emit("overlay-clear");
    case "run_ai_action":
      void answer(a.request);
      return;
    case "cancel_ai_action":
      cancelScreen();
      aiId = "";
      return;
    case "media_control":
      return play(a.command);
    case "calendar_status":
      return {
        events: story === "events" ? meetings : [],
        connected: story === "events",
        configured: false,
        syncedAt: Date.now() / 1000,
        prefs,
      };
    case "calendar_alerts":
      return [];
    case "calendar_connect":
    case "calendar_disconnect":
    case "set_api_key":
      throw "Accounts are disabled in this demo.";
    case "image_preview":
      return preview();
    case "run_file_action": {
      await pause(530);
      const suffix =
        typeof a.action === "object"
          ? a.action.export.format
          : a.action === "to_pdf"
            ? "pdf"
            : "zip";
      await emit("export", suffix);
      return { message: "Sample export complete", outputs: ["Pictures"] };
    }
  }
}
export async function invoke<T>(
  name: string,
  args?: Record<string, unknown>,
): Promise<T> {
  return (await route(name, (args ?? {}) as Args)) as T;
}
