import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const repo = process.argv[2];
if (!repo) throw Error("Pass the path to the DevClip git checkout");
function git(...args) {
  return execFileSync("git", ["-C", repo, ...args], { encoding: "utf8" });
}
const revision = git("rev-parse", "v0.2.1^{commit}").trim();
const preview = process.argv.includes("--preview");
if (!preview)
  throw Error(
    "Use --preview with the Ask screen checkout until the desktop release includes it.",
  );
const files = git("ls-tree", "--name-only", "-r", revision, "src")
  .trim()
  .split("\n");
files.push(
  ...["AskScreen.tsx", "ask-screen.css", "Tooltips.tsx", "tooltip.css"].map(
    (name) => "src/components/" + name,
  ),
);
for (const file of files.filter((f) => /\/(AskScreen|Tooltips)\.tsx$/.test(f)))
  readFileSync(join(repo, file));
for (const file of files) {
  if (
    !/^src\/(components\/|lib\/|hooks\/|index.css|theme-light.css)/.test(file)
  )
    continue;
  const output = join("demo/devclip", file.slice(4));
  mkdirSync(dirname(output), { recursive: true });
  let text = readFileSync(join(repo, file), "utf8").replaceAll("\r\n", "\n");
  if (file.endsWith("/AskScreen.tsx"))
    text =
      'import { example } from "../../screen";\n' +
      text
        .replace(
          'useState("");\n  const [answer',
          "useState<string>(example.question);\n  const [answer",
        )
        .replace(
          "e.currentTarget.setPointerCapture",
          "if (e.isTrusted) e.currentTarget.setPointerCapture",
        )
        .replace(
          "Only the preview and prompt go to Groq when you ask. Crop out\n                  private details first.",
          "Demo only · Sample screen and answers. Nothing is captured or sent.",
        )
        .replace(
          'placeholder="Ask a specific question (optional)"',
          'placeholder="Sample question" readOnly',
        )
        .replace(
          "disabled={busy}\n                      onChange",
          "disabled\n                      onChange",
        );
  if (file.endsWith("/Tooltips.tsx"))
    text = text
      .replace(
        ":hover, :focus-visible",
        ":hover, :focus-visible, [data-demo-hover]",
      )
      .replace(
        "if (!el || active",
        "if (!!el?.closest('[data-bar-edge]') !== bar) return;\n      if (!el || active",
      );
  // Keep the app's presentation. Adapt window boundaries and the demonstration clock.
  if (file.endsWith("/index.css"))
    text = text.replace(
      '@import "tailwindcss";',
      '@import "tailwindcss" source("./");',
    );
  if (file.endsWith("/ClipPreview.tsx"))
    text = text.replace(
      '!button.matches(":hover")',
      '!button.matches(":hover, [data-demo-hover]")',
    );
  if (file.endsWith("/FocusGrove.tsx"))
    text =
      'import { clockNow, memory } from "../../../clock";\n' +
      text
        .replaceAll("Date.now", "clockNow")
        .replaceAll("localStorage.", "memory.");
  if (file.endsWith("/SettingsModal.tsx"))
    text = text.replace('type="password"', 'type="password" disabled');
  if (file.endsWith("/CommandPalette.tsx"))
    text = text.replace(
      "inputRef.current?.focus()",
      "inputRef.current?.focus({preventScroll:true})",
    );
  writeFileSync(output, text);
}
writeFileSync(
  "demo/devclip/revision.txt",
  revision + " + working tree (Ask screen and tooltips)" + "\n",
);
