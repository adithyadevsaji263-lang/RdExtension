# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.2.0]

### Changed
- A new tab is now kept only if the user clicked a real link and the tab opened that link's site. Clicks on empty space that trigger `window.open()` no longer count as permission.
- Gesture reports from the content script now include whether the target was a link and its address.

### Added
- Extension icons (16, 48, 128 px) and a minimum Chrome version (102).
- Local test page, README, privacy policy and issue template.

## [0.1.0]

### Added
- First working version: closes tabs opened by a page when there was no click or key press in the preceding 1.5 seconds.
- Toolbar popup with an on/off switch, per-site allow list and closed-tab counter.
