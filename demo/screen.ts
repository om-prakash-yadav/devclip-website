// Use local artwork only, even when visitors take control.
import { examples, isExample } from "../src/examples";
const scene = new URLSearchParams(location.search).get("scene") ?? "";
export const example = examples[isExample(scene) ? scene : "screen"];
export class Channel<T> {
  onmessage: (part: T) => void = () => {};
}
export async function sampleFrame() {
  const image = new Image();
  image.src = example.image;
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = 1160;
  canvas.height = 710;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(image, 0, 0);
  const data = new ArrayBuffer(8 + canvas.width * canvas.height * 4);
  new Uint32Array(data, 0, 2).set([canvas.width, canvas.height]);
  new Uint8Array(data, 8).set(
    ctx.getImageData(0, 0, canvas.width, canvas.height).data,
  );
  return data;
}

let run = 0;
export function cancelScreen() {
  run++;
}
export async function reply(question: string, output: Channel<string>) {
  const id = ++run;
  const answer = question.startsWith("Transcribe")
    ? example.text
    : question.startsWith("Read this") && example === examples.screen
      ? "**Subtract the actual sum from the expected sum.**\n\n```python\ndef missing(nums):\n    n = len(nums)\n    return n * (n + 1) // 2 - sum(nums)\n```\nO(n) time · O(1) extra space. For [3, 0, 1], the difference is 6 − 4 = 2."
      : example.answer;
  for (const chunk of answer.match(/.{1,7}|\n/g) ?? []) {
    await new Promise((resolve) => setTimeout(resolve, 38));
    if (id !== run) return;
    output.onmessage(chunk);
  }
}
