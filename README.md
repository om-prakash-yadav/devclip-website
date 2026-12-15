<div align="center">

# DevClip website

The landing page for **[DevClip](https://github.com/om-prakash-yadav/devclip)**, the local-first AI clipboard and context bar for Windows.

![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)
![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Vercel ready](https://img.shields.io/badge/deploy-Vercel-000?style=flat-square&logo=vercel)

<br />

<img src="docs/preview.png" alt="The site's hero: the DevClip palette above the context bar" width="100%" />

</div>

---

A single static page that explains DevClip through **animated, scripted demos** built with React and CSS. It uses no videos and no GIFs, so it stays light, sharp on any screen and easy to change.

## What's on the page

| Section | Component | What it shows |
|---|---|---|
| **Hero** | `Hero.tsx` | A desktop with the palette finding an error by meaning, above the context bar, plus the Download button |
| **Rewrite** | `RewriteDemo.tsx` | A looping three-step story: select text in a chat, click Rewrite, and watch it fix itself |
| **Palette** | `Palette.tsx` | Semantic search, an AI explanation streaming in, and the six AI actions |
| **Secret Guard** | `Palette.tsx` | Keys in a `.env` file being masked |
| **Context bar** | `ContextBar.tsx` | File quick actions in File Explorer; media controls with seek bar and picture-in-picture |
| **How it works / Privacy / Providers** | `Sections.tsx` | Three steps to start, what stays local, and the supported AI providers |
| **Download** | `Sections.tsx` | Final call to action, with a note about the SmartScreen warning |

Every demo uses `useTimeline` (in `src/hooks.ts`), a small step sequencer. It only runs while the demo is on screen (IntersectionObserver), and it respects `prefers-reduced-motion`.

## Quick start

```sh
npm install
npm run dev       # http://localhost:5173
npm run build     # type-checks, then outputs dist/
npm run preview   # serves dist/ at http://localhost:4173
```

## Configuration

Everything that changes per release lives in **`src/site.ts`**:

```ts
export const REPO_URL = "https://github.com/om-prakash-yadav/devclip";
export const DOWNLOAD_URL = `${REPO_URL}/releases/latest/download/DevClip-Setup.exe`;
export const RELEASES_URL = `${REPO_URL}/releases`;
export const VERSION = "0.1.0";
```

> [!IMPORTANT]
> The Download button always points at the **latest** GitHub release. Every release must include an asset named exactly **`DevClip-Setup.exe`**, or the button returns a 404. After publishing a release, bump `VERSION` so the label matches.

## Deploy on Vercel

1. In Vercel, choose **Add New → Project** and import this repository.
2. Vercel detects Vite. Keep the defaults: build command `npm run build`, output directory `dist`.
3. Deploy. No environment variables are needed.

Every push to `main` deploys again automatically, and pull requests get preview URLs.

## Screenshot mode

The site has a mode for taking still images of single sections, which is how the images in the [DevClip README](https://github.com/om-prakash-yadav/devclip#readme) were made.

| Parameter | Effect |
|---|---|
| `?shot=<name>` | Shows only one section, in a 1120 px frame. Names: `hero`, `rewrite`, `palette`, `actions`, `guard`, `bar` |
| `&still` | Turns off all transitions and animations, so headless browsers capture the final state |
| `&<timeline>=<step>` | Stops a demo on a step: `rewrite` (0–5), `palette` (0–3), `guard` (0–1), `files` (0–3), `media` (0–3) |

For example, with `npm run preview` running:

```sh
msedge --headless=new --hide-scrollbars --force-device-scale-factor=2 \
  --window-size=1200,640 --virtual-time-budget=2500 \
  --screenshot=rewrite.png "http://localhost:4173/?shot=rewrite&still&rewrite=3"
```

## Project structure

```
src/
├─ site.ts               Repo URL, download link, version
├─ hooks.ts              useInView, useTimeline, useTyped, screenshot mode
├─ index.css             Theme, reveal and demo animations
├─ App.tsx               Page layout (and the ?shot= router)
└─ components/
   ├─ ui.tsx             Logo, Window, Kbd, BarShell, shared icons
   ├─ Hero.tsx           Nav, hero and the desktop scene
   ├─ RewriteDemo.tsx    Rewrite story
   ├─ Palette.tsx        Palette, AI actions, Secret Guard
   ├─ ContextBar.tsx     File actions and media cards
   └─ Sections.tsx       How it works, privacy, providers, download, footer
public/favicon.svg
```

## Related

- **App:** [om-prakash-yadav/devclip](https://github.com/om-prakash-yadav/devclip)
- **Latest release:** [Releases](https://github.com/om-prakash-yadav/devclip/releases/latest)
