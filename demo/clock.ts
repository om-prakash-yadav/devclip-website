// Accelerate the sample session only. Nothing is persisted to a visitor's browser.
let elapsed = 0;
export function clockNow() {
  return Date.now() + elapsed;
}
export function advance(ms: number) {
  elapsed += ms;
  window.dispatchEvent(new StorageEvent("storage"));
}
export const memory = {
  data: new Map<string, string>(),
  getItem(key: string) {
    return this.data.get(key) ?? null;
  },
  setItem(key: string, value: string) {
    this.data.set(key, value);
    queueMicrotask(() =>
      window.dispatchEvent(new StorageEvent("storage", { key })),
    );
  },
};
