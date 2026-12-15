import { BarCards, ContextBar } from "./components/ContextBar";
import { DesktopScene, Hero, Nav } from "./components/Hero";
import { AiActions, Palette, PaletteScene, SecretGuard } from "./components/Palette";
import { RewriteDemo, RewriteScene } from "./components/RewriteDemo";
import { SHOT } from "./hooks";
import { DownloadCta, Footer, HowItWorks, Privacy, Providers } from "./components/Sections";

/** One mockup alone, for README images (`?shot=<name>&still`). */
const SHOTS: Record<string, () => React.JSX.Element> = {
  hero: DesktopScene,
  rewrite: RewriteScene,
  palette: PaletteScene,
  actions: AiActions,
  guard: SecretGuard,
  bar: BarCards,
};

export function App() {
  const Shot = SHOT ? SHOTS[SHOT] : undefined;
  if (Shot) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(ellipse_at_50%_0%,rgba(124,58,237,0.18),transparent_60%),#07070a] p-10">
        <div className="mx-auto w-[1120px] [&>div]:!mt-0">
          <Shot />
        </div>
      </div>
    );
  }
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <RewriteDemo />
        <Palette />
        <ContextBar />
        <HowItWorks />
        <Privacy />
        <Providers />
        <DownloadCta />
      </main>
      <Footer />
    </>
  );
}
