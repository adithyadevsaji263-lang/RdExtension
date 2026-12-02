# Privacy Policy

**Redirect Closer does not collect, store on a server, sell or share any personal data.**

## What the extension does with your data

- **Browsing activity.** The extension reads page clicks and new-tab events in your browser only to decide whether to close a tab. This information is held in your browser's temporary session memory and is discarded when the browser closes. It is never sent anywhere.
- **Settings.** Your on/off switch and the list of sites you have allowed are saved with `chrome.storage.sync`. If you use Chrome Sync, Google may sync these settings across your own devices as it does for any extension. The developer has no access to them.
- **Counter.** The number of closed tabs is stored locally with `chrome.storage.local`.

## Network access

The extension makes no network requests of its own.

## Why it asks for broad permissions

| Permission | Reason |
| --- | --- |
| `<all_urls>` (content script) | Detect clicks and links on any page you visit |
| `webNavigation` | Detect when a page opens a new tab |
| `tabs` | Close the unwanted tab and read the source tab's address for the allow list |
| `storage` | Save your settings and temporary click information |

## Changes

If this policy changes, the change will be recorded in [CHANGELOG.md](CHANGELOG.md).

## Contact

Open an issue in this repository.
