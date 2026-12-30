# Changelog

## 0.65.0 — 2026-12-30

- Updated React Router and Mermaid to resolve production advisories, and Vite to resolve the critical development-server advisory.
- Kept diagram labels rendered as SVG text with Mermaid 13; the removed `htmlLabels` option is no longer supported.
- Focused review found no additional optimization, documentation, DRY or SOLID changes justified in this release.
- Production dependencies pass `npm audit`; three moderate advisories remain in the development-only Archiver dependency tree.

## 0.6.0 — 2026-12-30

Baseline release for the current portfolio:

- Updated the bilingual profile, CV location and language details.
- Improved project pages with localized architecture, screenshots and project metadata.
- Added admin publishing access and selectable project-card images.
- Updated repository and GitHub Pages links for `m-alex-99/myPortfolio`.
- Excluded local Visual Studio settings and database artifacts from Git.
