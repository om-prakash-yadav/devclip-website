import { useEffect, useRef, useState } from "react";

/**
 * Screenshot mode, for README images: `?still` turns animation off, and
 * `?still&<timeline>=<step>` freezes a named demo at a step.
 */
const PARAMS = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : new URLSearchParams();
export const STILL = PARAMS.has("still");
export const SHOT = PARAMS.get("shot");

/** True once the element has scrolled into view (and stays true). */
export function useInView<T extends Element>(margin = "0px 0px -12% 0px") {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [inView, margin]);
  return [ref, inView] as const;
}

/** True while the element is on screen; drives looping demos only when visible. */
export function useVisible<T extends Element>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, visible] as const;
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Steps through a looping scripted animation: `durations[i]` is how long step
 * `i` lasts in ms. Pauses while `running` is false. With reduced motion, rests
 * on `restStep`.
 */
export function useTimeline(durations: number[], running: boolean, restStep = durations.length - 1, name?: string) {
  const [step, setStep] = useState(0);
  const reduced = prefersReducedMotion() || STILL;
  useEffect(() => {
    if (reduced || !running) return;
    const t = window.setTimeout(() => setStep((s) => (s + 1) % durations.length), durations[step]);
    return () => window.clearTimeout(t);
  }, [step, running, durations, reduced]);
  if (STILL && name && PARAMS.has(name)) return Number(PARAMS.get(name));
  return reduced ? restStep : step;
}

/** Reveals `text` one character at a time while `active`. */
export function useTyped(text: string, active: boolean, msPerChar = 28) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) {
      setN(0);
      return;
    }
    if (prefersReducedMotion() || STILL) {
      setN(text.length);
      return;
    }
    if (n >= text.length) return;
    const t = window.setTimeout(() => setN((v) => v + 1), msPerChar);
    return () => window.clearTimeout(t);
  }, [active, n, text, msPerChar]);
  return text.slice(0, n);
}
