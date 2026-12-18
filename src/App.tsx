import { Hero, Features } from "./components/Hero";

import { Sections } from "./components/Sections";
import { Nav } from "./components/ui";

export function App() {
  return (
    <div id="home">
      <Nav />
      <main>
        <Hero />
        <Features />
      </main>
      <Sections />
    </div>
  );
}
