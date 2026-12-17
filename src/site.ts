/** Where the app lives. Set REPO_URL to the GitHub repository. */
export const REPO_URL = "https://github.com/om-prakash-yadav/devclip";

/**
 * Always the newest installer: GitHub redirects `releases/latest/download/<name>`
 * to that asset of the latest release, so each release must include an asset
 * named exactly `DevClip-Setup.exe`.
 */
export const DOWNLOAD_URL = `${REPO_URL}/releases/latest/download/DevClip-Setup.exe`;
export const RELEASES_URL = `${REPO_URL}/releases`;
export const VERSION = "0.2.0";
