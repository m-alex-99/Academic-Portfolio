# Changelog

## Unreleased

- Updated myFTP to its 1.0.0 release: description, Transfer > Send cover screenshot, public repository link and Windows/Android installers.
- Named the wallet project myWallet, preserving existing URLs and custom draft titles.
- Migrated published covers into legacy drafts missing both thumbnail and showcase fields, preserving custom or cleared covers.
- Added an authentic myWallet Windows development cover showing the locked screen, without personal data or bypassing Windows Hello.
- Updated the weParty cover to a fresh capture of the native Windows 0.5.0 test release sign-in screen with no personal data, and aligned its description and caption.
- Updated the myMusic cover to an isolated local Windows 0.7 build with unreleased changes.
- Updated the myMusic Windows sign-in screenshot and made project covers fill their cards.
- Added the Windows sign-in screen of weParty 0.1.0 in development and the main screen of the myFTP Windows debug prototype; documented their current limitations.
- Updated weCall, myMusic and myCipherWallet descriptions against their current source documentation; linked the private weCall 1.0.0 release and documented access and testing limitations.
- Updated the weCall and myMusic cover images to their Windows sign-in interfaces and fit screenshots within project cards.
- Replaced the showcased Portfolio/myLauncher entries with the five-app catalog: weCall, myMusic, weParty, myCipherWallet (provisional name) and myFTP, grouped by leisure/community and utilities.
- Deferred installers until each app completes v1.0, including migration of the known older weCall download.
- Added a visible admin entry and explicit login errors without deleting saved sessions on transient failures.
- Bounded admin/OAuth requests to 30 seconds and AI requests to 60 seconds; rejected empty OAuth tokens and malformed AI responses.
- Prevented duplicate CV/AI jobs and made the static CV fallback explicit.
- Replaced the vulnerable Archiver/glob/minimatch packaging chain with the streaming Yazl ZIP writer; retained the demo layout and executable Unix launcher.
- Centralized test discovery in `npm test` and documented QoS limits, security scope, deployment requirements and OAuth callback troubleshooting.

## 0.7.0 — 2026-12-30

- Added the portfolio icon and selectable color themes.
- Added myMusic, myLauncher and myCipherWallet, with compact cards below the main projects.
- Limited card technology badges while retaining the complete list on project pages.

## 0.65.0 — 2026-12-30

- Updated React Router and Mermaid to resolve production advisories, and Vite to resolve the critical development-server advisory.
- Kept diagram labels rendered as SVG text with Mermaid 13; the removed `htmlLabels` option is no longer supported.
- Focused review found no additional optimization, documentation, DRY or SOLID changes justified in this release.
- Deferred three moderate advisories in the development-only Archiver chain: Archiver 8 uses readdir-glob 3, which requires minimatch `^10.2.2`; patched minimatch starts at 11.0.1/11.0.8, and readdir-glob 4 is outside Archiver 8's declared range. No incompatible override was applied; production dependencies pass `npm audit`.

## 0.6.0 — 2026-12-30

Baseline release for the current portfolio:

- Updated the bilingual profile, CV location and language details.
- Improved project pages with localized architecture, screenshots and project metadata.
- Added admin publishing access and selectable project-card images.
- Updated repository and GitHub Pages links for `m-alex-99/myPortfolio`.
- Excluded local Visual Studio settings and database artifacts from Git.
