import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { mkdirSync, writeFileSync } from "node:fs";

const repo = process.argv[2];
if (!repo) throw Error("Pass the path to the DevClip git checkout");
function git(...args) {
  return execFileSync("git", ["-C", repo, ...args], { encoding: "utf8" });
}
const revision = git("rev-parse", "v0.2.1^{commit}").trim();
const files = git("ls-tree", "--name-only", "-r", revision, "src")
  .trim()
  .split("\n");
for (const file of files) {
  if (
    !/^src\/(components\/|lib\/|hooks\/|index.css|theme-light.css)/.test(file)
  )
    continue;
  const output = join("demo/devclip", file.slice(4));
  mkdirSync(dirname(output), { recursive: true });
  let text = git("show", revision + ":" + file);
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
writeFileSync("demo/devclip/revision.txt", revision + "\n");
