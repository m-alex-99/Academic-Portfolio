# Portfolio · Michael Alexander Mengual Pirpamer

Personal portfolio of a Telecommunications (Telematics) engineer, published on GitHub Pages:
**https://m-alex-99.github.io/portfolio/**

Portafolio personal de ingeniero de telecomunicación (Telemática), publicado en GitHub Pages.

## Probar / Try it

**ES:** Descarga `portfolio-demo.zip` desde [Releases](../../releases), descomprímelo e instala Node.js 20 o posterior. Abre `start.bat` (Windows) o ejecuta `./start.sh` (macOS/Linux): se abrirá `http://localhost:4173`. El ZIP contiene únicamente datos ficticios. Para crear tu propia copia, pulsa **Use this template**, y sigue [QUICKSTART](docs/QUICKSTART.md).

**EN:** Download `portfolio-demo.zip` from [Releases](../../releases), extract it and install Node.js 20 or later. Open `start.bat` (Windows) or run `./start.sh` (macOS/Linux): it opens `http://localhost:4173`. The ZIP contains fictional data only. To create your own copy, click **Use this template** and follow [QUICKSTART](docs/QUICKSTART.md).

The demo requires Node.js on the user's computer; it does not require npm or an internet connection to serve the site. Fonts and GitHub login require internet.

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

- GitHub Pages builds automatically use the repository owner as `VITE_OWNER_LOGIN`; a `VITE_OWNER_LOGIN` Actions variable can override it (useful for organization-owned repositories). For local builds, set `VITE_OWNER_LOGIN` to your GitHub login. Create a GitHub personal access token with no extra permissions and paste it at `#/admin`. It is stored in the browser and re-verified on each load.
- Optional **Continue with GitHub** login requires an OAuth app and a separately deployed Cloudflare Worker. Follow [OAuth setup](docs/QUICKSTART.md#oauth--github-login-optional--opcional). Until configured, the existing manual-token login remains available. The Worker exchanges the short-lived authorization code and keeps the OAuth client secret off the static website.
- The AI assistant uses any OpenAI-compatible endpoint. Endpoint, model and API key (⚙) are stored only in your browser's `localStorage`; they are never committed or published.
- This is a static site: the admin gate hides the tools but is not server-side security. Visitors cannot change the published site; only commits to `main` do.
- OAuth validates the GitHub identity but does not make this client-side gate a security boundary. Its access token is stored in browser localStorage and checked with GitHub on reload; an expired token requires signing in again.

`VITE_DATASET=sample` selects fictional data, excludes the entire `public/` folder from the build and uses separate draft, admin and AI storage keys. It neither loads `content.json` nor falls back to a static CV. The default (`personal`) preserves this repository's current deployment. Sample edits remain local: to publish custom content, replace the sample files or use your own personal dataset and `public/content.json`.

Run `npm run package:demo` to create `release/portfolio-demo.zip` with a relative-base build and local Node server. Pushing a `v*` tag runs the release workflow and publishes the ZIP and its SHA-256 checksum.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml` and publishes to GitHub Pages. `main` is protected: changes go through a pull request with the `build` check.

For a template copy, under **Settings > Pages** select **GitHub Actions**. The deploy workflow automatically sets the allowed GitHub login to the repository owner, so each copy uses its own owner; no `VITE_OWNER_LOGIN` variable is needed for a user-owned repository. For an organization-owned repository, set that Actions variable to your personal GitHub login. To use fictional content, also set `VITE_DATASET` to `sample`, then run the deployment workflow again. These are public build settings, not secrets. Without `VITE_DATASET=sample`, the build uses the personal dataset.

## Privacy

No credentials, tokens, phone number or local paths in the repository. CV PDFs and assets live in `public/`.

## License

[MIT](LICENSE)
