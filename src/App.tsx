import { Hero, Features } from "./components/Hero";

import { Sections } from "./components/Sections";
import { Nav, DownloadButton } from "./components/ui";
import { RELEASES_URL, VERSION } from "./site";

export function App() {
  return (
    <div id="home">
      <Nav />
      <main>
        <Hero />
        <div className="installer">
          <DownloadButton />
          <a href={RELEASES_URL + "/latest"}>
            Free · Windows 10 &amp; 11 · x64 · v{VERSION}
          </a>
        </div>
        <Features />
      </main>
      <Sections />
    </div>
  );
}
