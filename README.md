<p align="center">
  <img src="docs/logo.png" alt="Redirect Closer logo" width="140">
</p>

# Redirect Closer

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![Manifest V3](https://img.shields.io/badge/Chrome-Manifest%20V3-4285F4)
![No data collected](https://img.shields.io/badge/privacy-no%20data%20collected-brightgreen)

A small Chrome extension that closes tabs a page opens **without a genuine click on a link**: the "click anywhere and an ad tab opens" trick, popunders, and timer-based popups.

Everything runs locally in your browser. No servers, no tracking, no accounts.

<!-- Add a demo GIF at docs/demo.gif, then uncomment the line below.
![Demo](docs/demo.gif)
-->

## Why

Many ad-heavy and malicious sites attach a hidden handler to the whole page, so any click, even on blank space, calls `window.open()` and spawns a new tab. Standard popup blockers often let these through because a real user click triggered them. This extension looks at *what* you clicked, not just *that* you clicked.

## How it works

A content script reports each real user gesture (click, key press, touch) and whether it landed on an actual `<a href>` link. The background service worker listens for new tabs opened by a page and decides whether to keep them:

```mermaid
flowchart TD
    A[Page opens a new tab] --> B{User gesture on the<br/>source page in the last 1.5 s?}
    B -- No --> X[Close tab]
    B -- Yes --> C{Gesture was on a<br/>real link?}
    C -- No --> X
    C -- Yes --> D{New tab's site matches<br/>the clicked link's site?}
    D -- No --> X
    D -- Yes --> K[Keep tab]
```

| Situation | Result |
| --- | --- |
| You click a normal `target="_blank"` link | Kept |
| You click empty space and a tab opens | Closed |
| You click link A but site B opens (popunder) | Site B closed, A kept |
| A tab opens on a timer with no recent click | Closed |
| Site is on your allow list | Kept |

Only the `webNavigation.onCreatedNavigationTarget` event is used, so redirects *inside* the tab you are viewing are not touched.

## Install (from source)

1. Download or clone this repository.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the `extension/` folder (the one containing `manifest.json`).
4. Pin the extension to see the counter of closed tabs.

Requires Chrome 102 or newer (uses `chrome.storage.session`).

## Usage

Click the toolbar icon to:

- turn closing on or off,
- **allow popups on the current site** (useful for payment windows, "Sign in with Google" popups and similar),
- see how many tabs have been closed.

## Testing

A local test page covers each case in the table above.

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000/test/> and follow the expected result next to each button. Each test opens `example.com` or `example.org`, which are reserved for documentation.

## Known limitations

- **Invisible link overlays.** A transparent `<a>` stretched across the whole page counts as a real link click, so its tab is kept. Checking link visibility is on the roadmap.
- **Button-driven popups are closed.** Legitimate popups opened from a button (some OAuth and payment flows) are not links, so they get closed unless the site is allowed.
- **Same-tab redirects are not handled.** Closing the tab you are on would close the page you came to see.
- **Chrome and Chromium only** for now.

## Roadmap

- [ ] Detect invisible or off-screen link overlays
- [ ] Options page to tune the grace period and manage the allow list
- [ ] Firefox port
- [ ] Automated tests with a headless browser
- [ ] Chrome Web Store listing

## Project structure

```
extension/        the unpacked extension (load this folder in Chrome)
  manifest.json   Manifest V3 config
  background.js   service worker: decides which new tabs to close
  content.js      reports user gestures and whether they hit a link
  popup.html/js   toolbar popup (toggle, allow list, counter)
  icons/          16, 48 and 128 px icons
test/index.html   manual test page
docs/             logo and demo media
PRIVACY.md        what data is (not) collected
CHANGELOG.md      version history
```

## Privacy

No data leaves your device. See [PRIVACY.md](PRIVACY.md).

## Contributing

Issues and pull requests are welcome. If the extension closes a tab it should not have, or misses a popup, open an issue using the template and include the site and the steps you took.

## License

[MIT](LICENSE)
