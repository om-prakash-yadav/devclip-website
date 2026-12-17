import { useState } from "react";
import { Sparkles } from "lucide-react";

const examples = {
  Original:
    "hey can u send the new mockups by friday? we need em for the monday review",
  Professional:
    "Could you please send the updated mockups by Friday so we can prepare for Monday’s review?",
  Shorten: "Please send the mockups by Friday for Monday’s review.",
  "Bullet points":
    "• Send updated mockups by Friday.\n• Review them together on Monday.",
};

export function RewriteDemo() {
  const [mode, choose] = useState<keyof typeof examples>("Professional");
  return (
    <section id="ai" className="ai">
      <div className="wrap">
        <h2>
          Write it once. <em>Refine it in place.</em>
        </h2>
        <p>
          Select text in a supported app and choose Rewrite. Try a sample below.
        </p>
        <div className="editor">
          <div className="chips">
            {(Object.keys(examples) as (keyof typeof examples)[]).map((m) => (
              <button
                key={m}
                aria-pressed={mode === m}
                onClick={() => choose(m)}
              >
                {m}
              </button>
            ))}
          </div>
          <div className="letter" aria-live="polite">
            <span key={mode}>{examples[mode]}</span>
          </div>
          <small>
            <Sparkles /> Interactive example · No AI request
          </small>
        </div>
        <p>
          Bring a key from Groq, OpenAI, Anthropic, Gemini or OpenRouter. Use{" "}
          <kbd>Tab</kbd> in clipboard history to summarize clips, extract tasks
          or explain an error.
        </p>
      </div>
    </section>
  );
}
