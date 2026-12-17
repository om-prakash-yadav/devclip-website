<div align="center">

# DevClip for Windows

**Try the clipboard bar in your browser.**

[Open the live tour](https://devclip-two.vercel.app/) · [Desktop source](https://github.com/om-prakash-yadav/devclip) · [Windows releases](https://github.com/om-prakash-yadav/devclip/releases)

</div>

## Nine ways to try DevClip

Each scene uses React components from [DevClip v0.2.1](https://github.com/om-prakash-yadav/devclip/tree/v0.2.1/src). Follow the animated pointer or click a control to take over. Replay resets the sample desktop. Reduced motion leaves playback up to you.

| Walkthrough | Try it |
| --- | --- |
| [Quick paste](https://devclip-two.vercel.app/) | Hover over a clip, paste it into a project update and see it move to the front. |
| [History](https://devclip-two.vercel.app/#history) | Filter for links and recover a GitHub URL. |
| [Rewrite and AI actions](https://devclip-two.vercel.app/#ai) | Polish a draft or turn meeting notes into a checklist. |
| [Images](https://devclip-two.vercel.app/#images) | Resize two screenshots and preview exporting WebP copies. |
| [Focus Grove](https://devclip-two.vercel.app/#focus) | Watch a five-minute session bloom in seconds. |
| [Events and media](https://devclip-two.vercel.app/#events) | Check an agenda, see a reminder and change the track. |
| [Settings](https://devclip-two.vercel.app/#settings) | Switch to a smaller bar. |

The surrounding Windows desktop, messages and Explorer are simulated. A [browser bridge](demo/bridge.ts) handles native commands with in-memory data, scripted AI responses and silent media. The demos leave your clipboard, files, accounts and player alone.

## Run locally

Use Node.js 24 and npm. No credentials or desktop installation are needed.

~~~sh
npm ci
npm run dev
~~~

The [tour player](src/components/Tour.tsx) loads a separate [desktop](demo/main.tsx) as each example enters view. The [walkthroughs](demo/tour.ts) drive the controls and cue the camera. The website and desktop have separate style sheets.

## Refresh the desktop interface

1. Fetch release tags in a local DevClip checkout. Set the release tag in [sync-demo.mjs](scripts/sync-demo.mjs) and update [site.ts](src/site.ts), package versions, feature copy and FAQ.
2. Run the following from the website directory, adjusting the checkout path.

~~~sh
git -C ../devclip fetch --tags
node scripts/sync-demo.mjs ../devclip
npm run build
npm run preview
~~~

3. Review changes under [demo/devclip](demo/devclip), including [the source revision](demo/devclip/revision.txt). Remove obsolete files and check the browser adaptations for preview hover, focus timing, settings and keyboard focus. Keep desktop credentials out of the site.
4. Test all nine scenarios, manual input, replay, mobile and reduced motion. Vercel publishes **dist** from **main**. Verify both HTML entry points and the [latest Windows installer](https://github.com/om-prakash-yadav/devclip/releases/latest/download/DevClip-Setup.exe) after deployment.
