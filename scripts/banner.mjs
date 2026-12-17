import { createServer } from "vite";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync, writeFileSync } from "node:fs";
const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
});
try {
  const { Landscape } = await server.ssrLoadModule(
    "/demo/devclip/components/focus/Landscape.tsx",
  );
  const tree = renderToStaticMarkup(
    createElement(Landscape, { progress: 1, paused: true }),
  )
    .replace("<svg ", '<svg x="788" y="35" width="355" height="385" ')
    .replaceAll("var(--sky)", "#a5e2e1")
    .replaceAll("var(--ridge)", "#89788a")
    .replaceAll("var(--horizon)", "#ffe5c0")
    .replaceAll("var(--birds)", "#434052")
    .replace('id="bloom"', 'id="flower"')
    .replaceAll("#bloom", "#flower")
    .replaceAll('href="', 'xlink:href="');
  const art = readFileSync("public/bloom.svg", "utf8")
    .split(">")
    .slice(1)
    .join(">")
    .split("</svg>")[0]
    .replace('id="sky"', 'id="wallpaper"')
    .replaceAll("#sky", "#wallpaper");
  const logo = readFileSync("public/favicon.svg", "utf8").replace(
    "<svg ",
    '<svg x="69" y="65" width="78" height="78" ',
  );
  const { VERSION } = await server.ssrLoadModule("/src/site.ts");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1200 532" width="1200" height="532" font-family="Segoe UI,Arial,sans-serif" fill="#18233c">
  <defs><clipPath id="round"><rect width="1200" height="532" rx="30"/></clipPath><clipPath id="scene"><rect x="788" y="35" width="355" height="385" rx="24"/></clipPath></defs>
  <g clip-path="url(#round)">${art}
  <rect x="36" y="35" width="722" height="385" rx="24" fill="#fcfbff" fill-opacity=".96"/>
  ${logo}
  <text x="157" y="123" font-size="48" font-weight="700" letter-spacing="-2">DevClip</text>
  <text x="708" y="110" text-anchor="end" font-size="19" fill="#594bc5" font-weight="600">WINDOWS  ·  v${VERSION}</text>
  <g font-size="57" font-weight="700" letter-spacing="-2.5">
    <text x="76" y="225">Your Windows clipboard,</text>
    <text x="76" y="291" fill="#6048df">always within reach.</text>
  </g>
  <text x="78" y="366" font-size="24" fill="#506180">Search history  ·  Rewrite text  ·  Grow a focus tree</text>
  <g clip-path="url(#scene)">${tree}</g>
  <rect y="455" width="1200" height="77" fill="#191a2a" fill-opacity=".97"/>
  <g fill="#34364b"><rect x="38" y="470" width="310" height="46" rx="11"/><rect x="360" y="470" width="225" height="46" rx="11"/><rect x="597" y="470" width="172" height="46" rx="11"/></g>
  <g font-size="20" fill="#fff"><text x="55" y="501"><tspan fill="#bddaff">Aa　</tspan>Design review at 3 PM</text><text x="377" y="501"><tspan fill="#8cd9ff">URL　</tspan>github.com</text>
  <rect x="611" y="480" width="30" height="26" rx="6" fill="#935fff"/><text x="655" y="501">#935FFF</text>
  <text x="818" y="501" fill="#8be3c6">Focus  24:15</text><text x="980" y="501">Events　 ♫  Music</text></g></g></svg>`;
  writeFileSync("docs/devclip.svg", svg);
} finally {
  await server.close();
}
