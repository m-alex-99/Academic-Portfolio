# Portfolio · Michael Alexander Mengual Pirpamer

Personal portfolio of a Telecommunications (Telematics) engineer, published on GitHub Pages:
**https://m-alex-99.github.io/portfolio/**

Portafolio personal de ingeniero de telecomunicación (Telemática), publicado en GitHub Pages.

## Features / Funcionalidades

- **About & CV:** profile, experience, education, languages, technical and soft skills. ES/EN toggle.
- **Project cards:** equal-height cards with technology badges; each one opens its own page (`#/projects/<slug>`) with description, objectives, architecture blocks and three buttons: **Full Code**, **Quick Demo / Test** and **Product / Installer**.
- **CV generated from the site data** in the browser (`@react-pdf/renderer`): single column, real text, standard headings, ATS-friendly. Falls back to the static PDF in `public/cv/`.
- **Admin tools (owner only):** edit mode (inline editing, add/delete/reorder projects, export/import `content.json`) and an AI assistant that refines a job offer, recommends skills backed by the profile and generates a tailored CV. They only appear after signing in at `#/admin` with a GitHub token that belongs to the repository owner (see below).

## Stack

Vite · React 18 · TypeScript · Tailwind CSS 3 · `HashRouter` (works on GitHub Pages without a backend, relative `base`).

## Run locally / Ejecutar en local

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build
```

## Structure

```
src/
  data/profile.ts    profile, experience, skills (typed defaults)
  data/projects.ts   all projects, one typed file
  data/store.tsx     content store: local draft > public/content.json > defaults
  admin.tsx          owner verification (GitHub token) for admin tools
  components/        ProjectCard, ProjectDetail, TechBadge, ResumeSection, SkillsSection, AiAssistant, ...
  cv/                PDF document and download helper
public/              CV PDFs, project assets (thumbnails, TFG video and report)
.github/workflows/   ci.yml (build on PRs) and deploy.yml (GitHub Pages on push to main)
```

## Adding or editing content

- **Add a project:** append an entry to `src/data/projects.ts`; no component changes needed. Use `[TODO: URL]` where a public link is still missing (the button shows as unavailable).
- **Edit visually:** sign in at `#/admin`, press the ✎ button, edit, then **Export** to download `content.json`. Put it in `public/content.json` and commit to publish it.
- Edits live in the browser (`localStorage`) until published this way; use **Restore** to discard a local draft.

## Admin access and the AI assistant

- Create a GitHub personal access token with no extra permissions and paste it at `#/admin`. It is only used to check that the account is `m-alex-99`, and it is stored in the browser and re-verified on each load.
- The AI assistant uses any OpenAI-compatible endpoint. Endpoint, model and API key (⚙) are stored only in your browser's `localStorage`; they are never committed or published.
- This is a static site: the admin gate hides the tools but is not server-side security. Visitors cannot change the published site; only commits to `main` do.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml` and publishes to GitHub Pages. `main` is protected: changes go through a pull request with the `build` check.

## Privacy

No credentials, tokens, phone number or local paths in the repository. CV PDFs and assets live in `public/`.

## License

[MIT](LICENSE)
