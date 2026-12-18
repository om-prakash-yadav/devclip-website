<div align="center">

# DevClip for Windows

**See a problem? Ask your screen.**

[![Select a coding exercise and choose Solve code in the Ask screen preview](public/ask-screen.png)](https://devclip-two.vercel.app/?example=screen)

[Open the live tour](https://devclip-two.vercel.app/) · [Desktop source](https://github.com/om-prakash-yadav/devclip) · [Windows releases](https://github.com/om-prakash-yadav/devclip/releases)

</div>

## From a hover to a working example

The [coding walkthrough](https://devclip-two.vercel.app/?example=screen) zooms in on the sparkle in the Windows bar. Watch the pointer select a coding problem, then follow the answer from a one-line idea to a Python function. Click inside the demo to take over and try **Explain**, **Solve code** or **Read text**.

| Hover on the bar | Expand the solution |
| --- | --- |
| [![Ask screen tooltip and the most recent clips](docs/hover.png)](docs/hover.png) | [![Sample Python solution with a test case and Copy code button](docs/solution.png)](docs/solution.png) |

These images come from the browser demo. The tour uses a sample screen and scripted answers. It never reads your display or calls Groq. The Windows v0.2.1 installer does not include Ask screen or the new tooltips.

## Four more screens to try

| Example | What to look for |
| --- | --- |
| [Windows app error](https://devclip-two.vercel.app/?example=error) | Keep an edited spreadsheet safe when another app has the file open. |
| [Store analytics](https://devclip-two.vercel.app/?example=chart) | Compare orders and visits to spot a drop in conversion. |
| [Next steps](https://devclip-two.vercel.app/?example=next) | Fix a day/month mismatch before importing contacts. |
| [Design request](https://devclip-two.vercel.app/?example=form) | Turn a brief into suggested field values and flag the missing approver. |

Choose a scene to stay on it or use **Read sample answer** to see the response at page size. The form example suggests values without submitting anything.

## How the walkthroughs work

The tour uses [DevClip v0.2.1](https://github.com/om-prakash-yadav/devclip/tree/v0.2.1/src) with preview components from the desktop development build. Follow the animated pointer or click a control to take over. Replay resets the sample desktop. Reduced motion leaves playback up to you.

| Walkthrough | Try it |
| --- | --- |
| [Ask screen · Code](https://devclip-two.vercel.app/?example=screen) | Drag around the challenge and review the selected area. |
| [Quick paste](https://devclip-two.vercel.app/#paste) | Hover over a clip, paste it into a project update and see it move to the front. |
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

1. The [included snapshot](demo/devclip) is ready to run. Refresh it only from a desktop checkout containing the Ask screen and tooltip changes. The [sync script](scripts/sync-demo.mjs) uses the v0.2.1 tag for its file list and reads the preview files from the working tree. Review local changes first.
2. Run the following from the website directory, adjusting the checkout path.

~~~sh
git -C ../devclip fetch --tags
node scripts/sync-demo.mjs ../devclip --preview
npm run build
npm run preview
~~~

3. Review changes under [demo/devclip](demo/devclip), including [the source revision](demo/devclip/revision.txt). Remove obsolete files and check the browser adaptations for preview hover, focus timing, settings and keyboard focus. Keep desktop credentials out of the site.
4. Test all fourteen scenarios, manual input, replay, mobile and reduced motion. Vercel publishes **dist** from **main**. Verify both HTML entry points and the [latest Windows installer](https://github.com/om-prakash-yadav/devclip/releases/latest/download/DevClip-Setup.exe) after deployment.
