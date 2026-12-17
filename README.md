<div align="center">

# DevClip website

**An interactive tour of the Windows clipboard bar.**

[Live website](https://devclip-two.vercel.app/) · [App source](https://github.com/om-prakash-yadav/devclip) · [Windows releases](https://github.com/om-prakash-yadav/devclip/releases)

[![DevClip desktop bar and Focus Grove illustration](docs/devclip.svg)](https://devclip-two.vercel.app/)

</div>

## Explore the demos

Click a recent clip to paste into a sample message, search through example history, scale a wallpaper or grow a tree in Focus Grove. The page uses sample content throughout. It does not read the visitor’s clipboard, upload images, connect calendars or make AI requests.

| Experience | Implementation |
| --- | --- |
| Desktop with clickable clips and a message draft | [Hero.tsx](src/components/Hero.tsx) |
| History filters, image tools, media and agenda | [ContextBar.tsx](src/components/ContextBar.tsx) |
| Illustrated focus tree and moving landscape | [Landscape.tsx](src/components/Landscape.tsx) |
| Writing styles and example replies | [RewriteDemo.tsx](src/components/RewriteDemo.tsx) |
| FAQ, Windows downloads and project links | [Sections.tsx](src/components/Sections.tsx) |
| Responsive layout and reduced motion | [index.css](src/index.css) |

## Run locally

Use Node.js 24 and npm.

~~~sh
npm ci
npm run dev
~~~

Open the local URL printed by Vite. Test the mobile menu, the desktop bar, keyboard controls, and reduced-motion mode before publishing.

## Build and deploy

~~~sh
npm run build
npm run preview
~~~

The existing Vercel project builds the main branch with Vite and serves **dist**. No backend or environment variables are required. The page uses React, TypeScript, Lucide icons, locally served Inter and original SVG artwork.

## Release checklist

1. Publish the app release with an asset named **DevClip-Setup.exe**. GitHub uses that filename for the [latest download](https://github.com/om-prakash-yadav/devclip/releases/latest/download/DevClip-Setup.exe).
2. Update the version in [site.ts](src/site.ts), the package version and the release-specific FAQ. Keep the feature descriptions aligned with the [app README](https://github.com/om-prakash-yadav/devclip#readme).
3. Run **node scripts/banner.mjs** to regenerate the vector README banner. It renders the focus scene locally using the same component as the website.
4. Run the production build, review the responsive preview, then verify the deployed page and installer link.
