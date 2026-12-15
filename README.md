# DevClip website

The landing page for [DevClip](https://github.com/om-prakash-yadav/devclip), the AI clipboard and context bar for Windows.
Vite + React + Tailwind; a static site, ready for Vercel.

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

## Settings

`src/site.ts` holds the GitHub repository URL. The Download button links to
`<repo>/releases/latest/download/DevClip-Setup.exe`, so every GitHub release
must include an asset named exactly `DevClip-Setup.exe`.

## Deploy on Vercel

Import this repository in Vercel. It detects Vite: build command `npm run build`,
output directory `dist`. No environment variables are needed.
