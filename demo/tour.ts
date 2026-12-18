import { emit, meetings, pause, story, tell } from "./bridge";
import { isExample } from "../src/examples";
import { example } from "./screen";
import { advance } from "./clock";

const find = (selector: string, text = "") =>
  Array.from(document.querySelectorAll<HTMLElement>(selector)).find(
    (el) => el.getClientRects().length && el.textContent?.includes(text),
  );
const historyButton = 'button[data-tip^="Clipboard history"]';
const search = 'input[aria-label="Search clipboard"]';
const field = (el: HTMLInputElement | HTMLSelectElement, value: string) => {
  const proto =
    el instanceof HTMLInputElement
      ? HTMLInputElement.prototype
      : HTMLSelectElement.prototype;
  Object.getOwnPropertyDescriptor(proto, "value")!.set!.call(el, value);
  el.dispatchEvent(
    new Event(el instanceof HTMLSelectElement ? "change" : "input", {
      bubbles: true,
    }),
  );
};

export function direct() {
  let running = false,
    stopped = false;
  const pointer = document.getElementById("pointer")!;
  const clean = () => {
    pointer.style.opacity = "0";
    document
      .querySelectorAll<HTMLElement>("[data-demo-hover]")
      .forEach((el) => {
        delete el.dataset.demoHover;
        el.dispatchEvent(new PointerEvent("pointerout", { bubbles: true }));
      });
  };
  function takeover(e?: Event) {
    if (e && !e.isTrusted) return;
    if (!stopped) {
      stopped = true;
      document
        .querySelector(".ask-screen[data-selecting=true] canvas")
        ?.dispatchEvent(new PointerEvent("pointercancel", { bubbles: true }));
      clean();
      if (e?.type === "pointerdown") {
        const settle = () => {
          window.removeEventListener("pointerup", settle, true);
          window.removeEventListener("pointercancel", settle, true);
          tell("manual");
        };
        window.addEventListener("pointerup", settle, true);
        window.addEventListener("pointercancel", settle, true);
      } else tell("manual");
    }
  }
  const wait = async (ms: number) => {
    await pause(ms);
    if (stopped) throw new DOMException("Stopped", "AbortError");
  };
  function camera(angle: string, caption: string) {
    tell(angle, caption);
  }
  async function target(selector: string, text = "") {
    for (let i = 0; i < 35; i++) {
      const el = find(selector, text);
      if (el && !el.matches(":disabled")) return el;
      await wait(90);
    }
    throw Error("Missing demo control " + selector + " " + text);
  }
  async function point(selector: string, text = "", hold = 120) {
    const el = await target(selector, text);
    const r = el.getBoundingClientRect(),
      x = r.x + r.width * 0.56,
      y = r.y + r.height * 0.55;
    pointer.style.opacity = "1";
    pointer.style.transform = "translate(" + (x - 7) + "px," + (y - 6) + "px)";
    await wait(540);
    el.dataset.demoHover = "true";
    for (const type of ["pointerover", "pointermove"])
      el.dispatchEvent(
        new PointerEvent(type, {
          bubbles: true,
          clientX: x,
          clientY: y,
          pointerType: "mouse",
        }),
      );
    await wait(hold);
    return el;
  }
  async function click(selector: string, text = "", hold = 100) {
    const el = await point(selector, text, hold);

    if (story === "paste") {
      camera("desk", "The clip lands at the caret and moves to first place");
      await wait(270);
    }
    pointer.dataset.click = "true";
    el.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
    el.click();
    if (isExample(story) && text === "Expand")
      camera("solution", example.result);
    if (isExample(story) && el.dataset.tip === "Ask screen")
      camera("review", "Review the full screen or choose a smaller area");
    await wait(320);
    delete el.dataset.demoHover;
    pointer.dataset.click = "false";
    await wait(270);
  }
  async function key(k: string) {
    const input = await target(search);
    input.dispatchEvent(
      new KeyboardEvent("keydown", { key: k, bubbles: true }),
    );
    await wait(450);
  }
  async function run() {
    await wait(450);
    switch (story) {
      case "form":
      case "next":
      case "chart":
      case "error":
      case "screen": {
        camera("desk", example.question);
        await wait(1550);
        camera("spark", "Hover over the sparkle to find Ask screen");
        await click('[data-tip="Ask screen"]', "", 1580);
        await click(".ask-tabs button", "Select area", 450);
        camera("crop", example.select);
        const canvas = await target(".ask-screen canvas");
        const drag = (type: string, t: number) => {
          const [left, top, width, height] = example.crop;
          const x = left + width * t,
            y = top + height * t;
          pointer.style.transform =
            "translate(" + (x - 6) + "px," + (y - 5) + "px)";
          canvas.dispatchEvent(
            new PointerEvent(type, {
              bubbles: true,
              isPrimary: true,
              clientX: x,
              clientY: y,
              pointerId: 1,
              pointerType: "mouse",
            }),
          );
        };
        drag("pointermove", 0);
        await wait(650);
        drag("pointerdown", 0);
        pointer.style.transition = "none";
        try {
          for (let i = 1; i <= 52; i++) {
            await wait(18);
            drag("pointermove", 0.5 - 0.5 * Math.cos((i * Math.PI) / 52));
          }
          await wait(420);
          drag("pointerup", 1);
        } finally {
          pointer.style.removeProperty("transition");
        }
        const task = story === "screen" ? "Solve code" : "Explain";
        camera("review", example.question);
        await click(".ask-panel button", task, 320);
        await click(".ask-send", "Ask Groq", 380);
        camera("answer", "Read the sample answer, then expand it");
        await target(".ask-panel footer button", "Expand");
        await click(".ask-panel footer button", "Expand");
        if (story === "screen")
          await point(".ask-answer button", "Copy code", 1750);
        else await point(".ask-panel footer button", "Copy answer", 2350);
        await wait(1250);
        break;
      }
      case "paste":
        for (const [i, id] of [3, 2, 1].entries()) {
          camera(
            "bar",
            [
              "Preview the update",
              "Add the project link",
              "Bring over the exact color",
            ][i],
          );
          await click('[data-clip-id="' + id + '"]', "", 1550);

          await wait(1400);
        }
        break;
      case "history": {
        camera("bar", "Open clipboard history");
        await click(historyButton);
        camera("panel", "Filter the results to links");
        await click(".filter-trigger");
        await click("#clip-filters [data-choice]", "URL");
        await click("#clip-filters button", "Done");
        const input = (await target(search)) as HTMLInputElement;
        for (const char of "github") {
          field(input, input.value + char);
          await wait(130);
        }
        await wait(920);
        await key("Enter");
        camera("desk", "Paste the matching result with Enter");
        break;
      }
      case "rewrite":
        camera("desk", "Select the draft in the message");
        await click("#selection");
        camera("bar", "Choose Rewrite in the bar");
        await click('[data-tip^="Rewrite with AI"]');
        camera("desk", "Watch the corrected message appear in place");
        await wait(2950);
        break;
      case "tasks":
        camera("bar", "Find the meeting notes");
        await click(historyButton);
        camera("panel", "Press Tab for AI actions");
        await wait(820);
        await key("Tab");
        await click(
          '[aria-label="AI actions"] [role="option"]',
          "Extract tasks",
        );
        camera("panel", "Read the checklist as it streams in");
        await wait(2550);
        break;
      case "images": {
        camera("desk", "Select two screenshots in File Explorer");
        await click("#batch");
        camera("bar", "Open Image tools");
        await click('[data-tip^="Image tools"]');
        camera("panel", "Choose WebP and scale both files");
        const select = (await point("#image-format")) as HTMLSelectElement;
        field(select, "webp");
        delete select.dataset.demoHover;
        await wait(600);
        const range = (await point("#resize-scale")) as HTMLInputElement;
        const r = range.getBoundingClientRect();
        for (let pct = 100; pct >= 50; pct -= 2) {
          pointer.style.transform =
            "translate(" +
            (r.left + (r.width * pct) / 400 - 5) +
            "px," +
            (r.top + r.height / 2 - 4) +
            "px)";
          field(range, String(pct));
          await wait(28);
        }
        delete range.dataset.demoHover;
        await click("footer button", "Export");
        camera("panel", "Export copies beside the originals");
        break;
      }
      case "focus":
        camera("right", "Open Focus Grove");
        await click(".grove-button");
        camera("panel", "Choose five minutes and start");
        await click(".grove-presets button", "5 min");
        await click(".grove-primary");
        clean();
        camera("panel", "Five minutes of growth in six seconds");
        for (let i = 0; i < 75; i++) {
          await wait(80);
          advance(4000);
        }
        camera("panel", "One completed session, one tree");
        break;
      case "events":
        camera("right", "Open your upcoming agenda");
        await click(".events-button");
        camera("panel", "See what’s coming up over the next seven days");
        await wait(1550);
        await click('[aria-label="Close events"]');
        camera("right", "A reminder arrives ten minutes before the review");
        await emit("calendar-alert", meetings.slice(0, 1));
        await wait(1600);
        break;
      case "media":
        camera("right", "Pause the current song");
        await click(".media-play");
        camera("right", "Skip to the next track");
        await click('button[data-tip="Next track"]');
        camera("right", "Resume without leaving the draft");
        await click(".media-play");
        break;
      case "settings":
        camera("right", "Open Settings from the bar");
        await click('button[data-tip="Settings"]');
        camera("panel", "Review capture protection and history limits");
        await wait(1100);
        await click("#panel nav button", "Bar");
        await click('[aria-label="Bar size"][role="combobox"]');
        await click('[aria-label="Bar size"] [role="option"]', "Medium");
        camera("panel", "See the more compact bar");
        await wait(1000);
        break;
    }
    await wait(1150);
    clean();
    tell("ended");
  }
  function message(e: MessageEvent) {
    if (e.origin !== location.origin || e.source !== parent) return;
    if (e.data === "manual") takeover();
    if (e.data === "play" && !running && !stopped) {
      running = true;
      void run().catch((err) => {
        if (!stopped) {
          console.error(err);
          clean();
          tell("failed");
        }
      });
    }
  }
  window.addEventListener("message", message);
  window.addEventListener("pointerdown", takeover, true);
  window.addEventListener("keydown", takeover, true);
  tell("ready");
  return () => {
    stopped = true;
    window.removeEventListener("message", message);
    window.removeEventListener("pointerdown", takeover, true);
    window.removeEventListener("keydown", takeover, true);
  };
}
