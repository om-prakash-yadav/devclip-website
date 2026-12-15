import { ContextBar } from "./components/ContextBar";
import { Hero, Nav } from "./components/Hero";
import { Palette } from "./components/Palette";
import { RewriteDemo } from "./components/RewriteDemo";
import { DownloadCta, Footer, HowItWorks, Privacy, Providers } from "./components/Sections";

export function App() {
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
