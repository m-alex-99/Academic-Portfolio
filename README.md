# Portfolio · Michael Alexander Mengual Pirpamer

Personal portfolio of a Telecommunications (Telematics) engineer, published on GitHub Pages:
**https://m-alex-99.github.io/myPortfolio/**

**Version: 0.7.0** · [Español](#español)

## Try it / Probar

**EN:** Download `portfolio-demo.zip` from [Releases](../../releases), extract it and install Node.js 20 or later. Open `start.bat` (Windows) or run `./start.sh` (macOS/Linux): it opens `http://localhost:4173`. The ZIP contains fictional data only. To create your own copy, click **Use this template** and follow [QUICKSTART](docs/QUICKSTART.md).

The demo requires Node.js on the user's computer; it does not require npm or an internet connection to serve the site. Fonts and GitHub login require internet.

## Features / Funcionalidades

- **About & CV:** profile, experience, education, languages, technical and soft skills. Optional localized locations on experience, education and training entries appear in the generated CV when set. ES/EN toggle.
- **Project cards:** equal-height cards with technology badges; each one opens its own page (`#/projects/<slug>`) with description, objectives, architecture connections and blocks, a screenshot showcase and three buttons: **Full Code**, **Quick Demo / Test** and **Product / Installer**.
- **CV generated from the site data** in the browser (`@react-pdf/renderer`): single column, real text, standard headings, ATS-friendly. Falls back to the static PDF in `public/cv/`.
- **Admin tools (owner only):** edit mode (inline editing, add/delete/reorder projects, export/import `content.json`) and an AI assistant that refines a job offer, recommends skills backed by the profile and generates a tailored CV. The Skills section is visible only in edit mode. Sign in at `#/admin` with the configured GitHub account; GitHub OAuth or a personal access token can be used (see below).

## Stack

Vite · React 18 · TypeScript · Tailwind CSS 3 · `HashRouter` with a relative `base` on GitHub Pages. The website is static; optional GitHub OAuth uses a separate Cloudflare Worker.

The theme selector offers **Clasic** (the default), Oscuro, Medianoche and Light, with complementary blue and violet accents. The choice is saved locally in the browser.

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
  data/projects.ts   project types and main project defaults
  data/additionalProjects.ts  remaining project defaults
  data/store.tsx     content store: local draft > public/content.json > defaults
  admin.tsx          GitHub account verification for admin tools
  githubOAuth.ts     optional GitHub OAuth sign-in
  components/        ProjectCard, ProjectDetail, TechBadge, ResumeSection, SkillsSection, AiAssistant, ...
  cv/                PDF document and download helper
public/              CV PDFs, project assets (thumbnails, TFG video and report)
oauth-worker/        optional Cloudflare Worker for OAuth code exchange
.github/workflows/   ci.yml (build on PRs) and deploy.yml (GitHub Pages on push to main)
```

## Adding or editing content

- **Add a project:** append an entry to `src/data/projects.ts`; no component changes needed. Use `[TODO: URL]` where a public link is still missing (the button shows as unavailable).
- **Project categories:** set `category` to `leisure` (weCall, myMusic, weParty) or `utilities` (myWallet, myFTP). Uncategorized projects appear in a separate group. Reordering works within each category; `prominence: 'minor'` still makes a card compact without changing its category. Portfolio itself and myLauncher are no longer showcased.
- **Wallet name:** the project is named myWallet. The existing `mycipherwallet` slug is retained to preserve links and saved drafts; the old default title is migrated without replacing custom titles.
- **Legacy covers:** drafts without thumbnail or showcase fields receive the published cover. Custom thumbnails, empty thumbnail values, and existing showcases (including empty lists) are preserved.
- **Installers:** add verified download links and installation instructions only once an app completes v1.0. weCall 1.0.0 has Windows and Android downloads, but its repository and releases are private and require access. myFTP 1.0.0 has public Windows and Android downloads in [myFTP-app](https://github.com/m-alex-99/myFTP-app/releases/tag/v1.0.0). Other apps remain pending. Updates are manual, not automatic release monitoring.
- **Edit visually:** sign in at `#/admin`, press the ✎ button, edit, then **Export** to download `content.json`. Put it in `public/content.json` and commit to publish it.
- **Publish from the editor (admin only):** **Publicar cambios** creates a branch and pull request containing the current `public/content.json`; the generated PR title and description are in English. It never writes directly to the default branch or merges automatically. Review and merge the PR, then wait for GitHub Pages to deploy before sharing the updated site. The local draft remains available, including edits made while publication is running. New image files must be committed separately. Use a fine-grained GitHub token restricted to this repository with **Contents: read and write** and **Pull requests: read and write**. A login-only OAuth token or a token without these permissions still supports local editing, but cannot publish. Pages builds set `VITE_GITHUB_REPOSITORY` automatically; set it to `owner/repo` for local builds or template copies. The sample demo has no Publish button.
- **Profile location:** edit the locality separately in Spanish and English. Older drafts and imported files retain their original location in both languages until edited.
- **Timeline locations:** experience, education and training entries can have an optional ES/EN locality. Set it in edit mode; it is shown in the portfolio and generated CV only when present.
- **Architecture and showcase:** add localized connections and screenshots in project edit mode. Mermaid renders all connections as a single diagram with shared components; use the same component name across connections to join them. The diagram updates with the active language and supports horizontal scrolling on small screens. Place image files under `public/` and enter their relative paths (for example `media/screen.png`); provide a caption in both languages. These optional fields also work in `src/data/projects.ts` and `content.json`; older drafts remain compatible. The sample dataset excludes `public/`, so it needs separately included assets to display screenshots.
- **Current screenshots:** the cover images show the Windows sign-in screens of weCall 1.0.0, a local myMusic 0.7 build with unreleased changes and the native weParty 0.5.0 test release, plus the Transfer > Send tab of the released myFTP 1.0.0 Windows app, without personal data. The myMusic screenshot was rendered in an isolated WPF host with demonstration data. myWallet shows its Windows development client's locked screen while verifying Windows Hello, with no cards or personal data; it is not a 1.0.0 release. Android screenshots remain blocked for security. Do not remove screen protections or publish private user data to obtain images.
- Edits live in the browser (`localStorage`) until published this way; use **Restore** to discard a local draft.
- **Draft migration:** older personal drafts remove LTE, Portfolio and myLauncher, add the five-app catalog once, apply its categories and replace the known pre-v1.0 weCall installer link/card when a current release is available. Customized profile, project details, other links, connections and screenshots are preserved. Later deletions and reordering are respected.
- **Test and publish:** run `npm test`, `npm run build` and `npm run package:demo`. `npm test` discovers all `*.test.mjs` suites, including admin, browser OAuth, Worker, AI, CV, content publishing and project rendering. Export `content.json`, place it in `public/` with any new assets, and open a pull request to `main`. CI uses the same command; merging the reviewed pull request to `main` triggers the GitHub Pages deployment.

## Admin access / Acceso de administrador

**EN:** Use the header's **/admin** link or open [admin](https://m-alex-99.github.io/myPortfolio/#/admin), select **Continuar con GitHub** and authorize the app with the owner account. Back on the portfolio, ✎ (edit) and ✦ (AI) appear in the header. Being signed in to github.com alone does not sign you in here; authorize again if the session expires. A personal GitHub token without extra permissions is also supported. If OAuth is not configured, the page explains this and keeps token login available. Network/API failures are shown without deleting a stored session; an invalid token or a different account does clear it.

- For a copy of the project, GitHub Pages builds automatically use the repository owner as `VITE_OWNER_LOGIN`; an Actions variable can override it (useful for organization-owned repositories). For local builds, set `VITE_OWNER_LOGIN` to your GitHub login.
- **Continuar con GitHub** requires an OAuth app and a separately deployed Cloudflare Worker for each copy. Follow [OAuth setup](docs/QUICKSTART.md#oauth--github-login-optional--opcional). Until configured, the manual-token login remains available. The Worker exchanges the short-lived authorization code and keeps the OAuth client secret off the static website.
- The AI assistant uses any OpenAI-compatible endpoint. Endpoint, model and API key (⚙) are stored only in your browser's `localStorage`; they are never committed or published.
- This is a static site: the admin gate hides the tools but is not server-side security. Visitors cannot change the published site; only commits to `main` do.
- OAuth validates the GitHub identity but does not make this client-side gate a security boundary. Its access token is stored in browser localStorage and checked with GitHub on reload; an expired token requires signing in again.

`VITE_DATASET=sample` selects fictional data, excludes the entire `public/` folder from the build and uses separate draft, admin and AI storage keys. It neither loads `content.json` nor falls back to a static CV. The default (`personal`) preserves this repository's current deployment. Sample edits remain local: to publish custom content, replace the sample files or use your own personal dataset and `public/content.json`.

The favicon and Apple touch icon are bundled from `src/assets/` for both datasets; they do not enable PWA installation.

Run `npm run package:demo` to create `release/portfolio-demo.zip` with a relative-base build, the package version in `VERSION` and a local Node server. Pushing a `v*` tag runs the release workflow and publishes the ZIP and its SHA-256 checksum.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml` and publishes to GitHub Pages. Use a pull request and require the `build` check before merging. Branch protection must be configured separately in GitHub; CI alone does not enforce it.

For a template copy, under **Settings > Pages** select **GitHub Actions**. The deploy workflow automatically sets the allowed GitHub login to the repository owner, so each copy uses its own owner; no `VITE_OWNER_LOGIN` variable is needed for a user-owned repository. For an organization-owned repository, set that Actions variable to your personal GitHub login. To use fictional content, also set `VITE_DATASET` to `sample`, then run the deployment workflow again. These are public build settings, not secrets. Without `VITE_DATASET=sample`, the build uses the personal dataset.

## Quality, QoS and security / Calidad, QoS y seguridad

There is no contractual SLA or monitored availability/latency claim. GitHub Pages, GitHub OAuth, Cloudflare and the AI provider are external services. These are request-abort policies, not end-to-end timing guarantees. UI scheduling, browser timer throttling, PDF rendering and external deployment remain outside those bounds.

| Operation | Policy |
|---|---|
| Admin verification | Scheduled abort after 30 s, including the response body; transient failures retain the saved token. |
| OAuth exchange | 30 s in the browser and 30 s for the Worker request to GitHub. A consumed code is not retried automatically. |
| Publishing | 30 s per request; the complete sequence has no overall deadline. If the result is uncertain, the draft is preserved and the user is asked to check the branch/PR before retrying. |
| AI | 60 s per request; empty or malformed responses are explicitly rejected. Duplicate submissions are prevented before the next render. |
| CV / PDF | No rendering deadline is guaranteed. The button prevents simultaneous PDF jobs; on failure the static PDF is offered with a warning that it may be outdated or in a different language. |

- **DRY/SOLID:** keep UI, content persistence/migrations, authentication, PDF rendering and release packaging separate. Reuse native `AbortSignal.timeout` and the single `npm test` entry point; do not add class hierarchies solely to claim SOLID compliance. Typed defaults and customizable `public/content.json` intentionally remain distinct.
- **Dependency audit:** run `npm audit` for the complete dependency tree. The ZIP packager uses Yazl rather than Archiver's affected glob/minimatch chain, streams output and propagates file/stream errors. This does not make future audits unnecessary.
- **Security scope:** the reviewed project/admin diff had no confirmed exploitable code vulnerabilities. The dependency advisories were addressed separately. This is not a full penetration test, a security certification or proof of absence of vulnerabilities.
- **Trust boundaries:** admin controls are a client-side convenience, not server-side access control. GitHub enforces publication permissions. Tokens/API keys stored in `localStorage` remain readable to JavaScript on this origin; use least-privilege tokens, trusted AI endpoints and a private browser profile. Nothing here protects against a compromised origin or browser extension.
- **Operations:** verify `npm test`, personal and sample builds, demo ZIP contents and `npm audit` before release. Redeploy the Cloudflare Worker separately to apply Worker code/configuration changes; pushing this repository does not update that service. Availability and Core Web Vitals need external monitoring before setting or claiming SLOs.

## Privacy

No credentials, tokens, phone number or local paths in the repository. CV PDFs and assets live in `public/`.

## License

[MIT](LICENSE)

---

# Español

Portafolio personal de un ingeniero de telecomunicación (Telemática), publicado en GitHub Pages:
**https://m-alex-99.github.io/myPortfolio/**

**Versión: 0.7.0** · [English](#portfolio--michael-alexander-mengual-pirpamer)

## Probar

Descarga `portfolio-demo.zip` desde [Releases](../../releases), descomprímelo e instala Node.js 20 o posterior. Abre `start.bat` (Windows) o ejecuta `./start.sh` (macOS/Linux): se abrirá `http://localhost:4173`. El ZIP contiene únicamente datos ficticios. Para crear tu propia copia, pulsa **Use this template** y sigue la [guía de inicio rápido](docs/QUICKSTART.md#español).

La demo requiere Node.js, pero no npm ni conexión a Internet para servir la web. Las fuentes y el inicio de sesión con GitHub sí requieren conexión.

## Funcionalidades

- **Perfil y CV:** perfil, experiencia, educación, idiomas y habilidades técnicas y blandas. Las localidades opcionales de experiencia, educación y formación aparecen en el CV generado. Selector ES/EN.
- **Tarjetas de proyectos:** tarjetas de igual altura con tecnologías; cada una abre su página (`#/projects/<slug>`) con descripción, objetivos, conexiones y bloques de arquitectura, capturas y botones **Full Code**, **Quick Demo / Test** y **Product / Installer**.
- **CV generado** en el navegador a partir de los datos de la web (`@react-pdf/renderer`): una columna, texto real y encabezados estándar, compatible con ATS. Recurre al PDF estático en `public/cv/` si falla.
- **Herramientas de administración (solo propietario):** edición en línea, alta y baja y reordenación de proyectos, importación y exportación de `content.json`, y asistente de IA que refina ofertas, recomienda habilidades respaldadas por el perfil y genera un CV adaptado. La sección de habilidades solo aparece en modo edición. Accede mediante `#/admin` con la cuenta de GitHub configurada, OAuth o un token personal.

## Tecnologías

Vite · React 18 · TypeScript · Tailwind CSS 3 · `HashRouter` con `base` relativa en GitHub Pages. La web es estática; OAuth de GitHub opcional utiliza un Cloudflare Worker independiente.

El selector ofrece **Clasic** (predeterminado), Oscuro, Medianoche y Light, con acentos azules y violetas. La elección se guarda localmente en el navegador.

## Ejecutar en local

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # comprobación de tipos y compilación en dist/
npm run preview  # servir la compilación
```

## Estructura

```text
src/
  data/profile.ts    perfil, experiencia y habilidades predeterminadas
  data/projects.ts   tipos de proyecto y valores principales predeterminados
  data/additionalProjects.ts  demás proyectos predeterminados
  data/store.tsx     contenido: borrador local > public/content.json > valores predeterminados
  admin.tsx          verificación de la cuenta de GitHub para administración
  githubOAuth.ts     inicio de sesión OAuth opcional
  components/        tarjetas y detalle de proyectos, secciones, asistente de IA, etc.
  cv/                documento PDF y descarga
public/              PDF del CV y recursos de proyectos (portadas, vídeo e informe del TFG)
oauth-worker/        Cloudflare Worker opcional para el intercambio del código OAuth
.github/workflows/   ci.yml (compilación en PR) y deploy.yml (GitHub Pages al subir a main)
```

## Añadir o editar contenido

- **Añadir un proyecto:** incorpora una entrada a `src/data/projects.ts`, sin cambiar componentes. Usa `[TODO: URL]` para enlaces públicos pendientes; el botón aparecerá como no disponible.
- **Categorías:** usa `leisure` para weCall, myMusic y weParty, y `utilities` para myWallet y myFTP. Los proyectos sin categoría aparecen en otro grupo. La ordenación se realiza dentro de cada categoría; `prominence: 'minor'` mantiene compacta una tarjeta sin cambiar su categoría. El portfolio y myLauncher ya no se muestran como proyectos.
- **Nombre de la cartera:** el proyecto se llama myWallet. Se conserva el slug `mycipherwallet` para no romper enlaces ni borradores; el título predeterminado antiguo se migra sin sustituir títulos personalizados.
- **Portadas antiguas:** los borradores sin campos de portada ni showcase reciben la portada publicada. Se conservan las portadas personalizadas, los valores vacíos y los showcases existentes, incluidos los vacíos.
- **Instaladores:** añade enlaces verificados e instrucciones solo cuando cada aplicación complete la v1.0. weCall 1.0.0 ofrece descargas para Windows y Android en un repositorio privado que requiere acceso. myFTP 1.0.0 tiene descargas públicas para Windows y Android en [myFTP-app](https://github.com/m-alex-99/myFTP-app/releases/tag/v1.0.0). Las demás siguen pendientes. Las actualizaciones son manuales y no monitorizan releases.
- **Edición visual:** inicia sesión en `#/admin`, pulsa ✎, edita y usa **Export** para descargar `content.json`. Colócalo en `public/content.json` y confírmalo para publicar.
- **Publicar desde el editor (solo administrador):** **Publicar cambios** crea una rama y una PR con el `public/content.json` actual; el título y la descripción generados están en inglés. No escribe directamente en la rama predeterminada ni fusiona automáticamente. Revisa y fusiona la PR y espera al despliegue de GitHub Pages antes de compartir la web. El borrador local se conserva, incluso los cambios hechos durante la publicación. Los archivos de imagen nuevos se confirman por separado. Utiliza un token de GitHub de acceso limitado al repositorio con **Contents: read and write** y **Pull requests: read and write**. OAuth solo de inicio de sesión o un token sin esos permisos permite editar localmente, pero no publicar. Pages configura `VITE_GITHUB_REPOSITORY` automáticamente; en compilaciones locales o copias de plantilla, usa `propietario/repositorio`. La demo sample no tiene botón de publicación.
- **Localidad del perfil:** edita español e inglés por separado. Los borradores antiguos y archivos importados conservan su localidad original en ambos idiomas hasta que se editen.
- **Localidades de la cronología:** las entradas de experiencia, educación y formación admiten una localidad opcional ES/EN, visible tanto en el portfolio como en el CV generado.
- **Arquitectura y capturas:** añade conexiones y capturas localizadas en modo edición. Mermaid dibuja las conexiones como un único diagrama con componentes compartidos; usa el mismo nombre para unirlos. El diagrama se actualiza al cambiar el idioma y permite desplazamiento horizontal en pantallas pequeñas. Guarda las imágenes bajo `public/`, usa rutas relativas como `media/screen.png` y añade pies en ambos idiomas. Estos campos opcionales también funcionan en `src/data/projects.ts` y `content.json`; los borradores antiguos siguen siendo compatibles. El dataset sample excluye `public/`, por lo que necesita recursos propios.
- **Capturas actuales:** las portadas muestran el inicio de sesión Windows de weCall 1.0.0, una compilación local de myMusic 0.7 con cambios no publicados y la versión de prueba nativa de weParty 0.5.0, además de Transferir > Enviar de myFTP 1.0.0, sin datos personales. La captura de myMusic se generó en un host WPF aislado con datos de demostración. myWallet muestra la pantalla bloqueada de su cliente Windows en desarrollo mientras verifica Windows Hello, sin tarjetas ni datos personales; no es una release 1.0.0. Android sigue bloqueando capturas por seguridad. No elimines protecciones de pantalla ni publiques datos privados para obtener imágenes.
- Los cambios permanecen en el navegador (`localStorage`) hasta que se publiquen; usa **Restore** para descartar un borrador local.
- **Migración de borradores:** los borradores personales antiguos retiran LTE, Portfolio y myLauncher, incorporan el catálogo de cinco apps una vez, aplican sus categorías y sustituyen el enlace y la tarjeta conocidos del instalador weCall anterior a v1.0 cuando existe una release actual. Se conservan perfil, detalles de proyectos, otros enlaces, conexiones y capturas personalizados. También se respetan las eliminaciones y reordenaciones posteriores.
- **Probar y publicar:** ejecuta `npm test`, `npm run build` y `npm run package:demo`. `npm test` descubre todas las pruebas `*.test.mjs`, incluidas administración, OAuth del navegador, Worker, IA, CV, publicación y renderizado de proyectos. Exporta `content.json`, colócalo en `public/` con los recursos nuevos y abre una PR a `main`. CI usa el mismo comando; fusionar la PR revisada inicia el despliegue de GitHub Pages.

## Acceso de administrador

Usa **/admin** en la cabecera o entra en [administración](https://m-alex-99.github.io/myPortfolio/#/admin), pulsa **Continuar con GitHub** y autoriza la aplicación con la cuenta propietaria. Al volver aparecen ✎ (editar) y ✦ (IA). Estar conectado a github.com no inicia sesión automáticamente en el portfolio; si la sesión caduca, vuelve a autorizarla. También se admite un token personal sin permisos adicionales. Si OAuth no está configurado, la pantalla lo indica y conserva el acceso por token. Los fallos de red o API no borran una sesión guardada; un token inválido o una cuenta distinta sí la cierran.

- En una copia, GitHub Pages usa automáticamente el propietario del repositorio como `VITE_OWNER_LOGIN`; una variable de Actions puede sustituirlo, por ejemplo, en repositorios de organizaciones. En local, configura tu usuario de GitHub.
- **Continuar con GitHub** requiere una OAuth App y un Cloudflare Worker desplegado por separado para cada copia. Consulta la [configuración de OAuth](docs/QUICKSTART.md#oauth--github-login-optional--opcional). Mientras no esté configurado, sigue disponible el acceso manual por token. El Worker intercambia el código temporal y mantiene el secreto OAuth fuera de la web estática.
- El asistente de IA usa cualquier endpoint compatible con OpenAI. El endpoint, modelo y clave API (⚙) se guardan solo en el `localStorage` del navegador; nunca se confirman ni publican.
- Esta web es estática: el filtro de admin oculta herramientas, pero no es seguridad del servidor. Los visitantes no pueden cambiar la web publicada; solo los commits en `main` lo hacen.
- OAuth valida la identidad en GitHub, pero no convierte este filtro del cliente en una barrera de seguridad. Su token se guarda en `localStorage` y se comprueba con GitHub al recargar; si caduca hay que iniciar sesión de nuevo.

`VITE_DATASET=sample` selecciona datos ficticios, excluye todo `public/` del build y usa claves separadas para borradores, administración e IA. No carga `content.json` ni recurre al CV estático. El valor predeterminado (`personal`) conserva el despliegue actual. Los cambios sample permanecen locales: para publicar contenido propio, sustituye los archivos sample o usa tu dataset personal y `public/content.json`.

El favicon y el icono para Apple se incluyen desde `src/assets/` en ambos datasets; no habilitan la instalación como PWA.

Ejecuta `npm run package:demo` para crear `release/portfolio-demo.zip` con un build de base relativa, la versión del paquete en `VERSION` y un servidor Node local. Subir una etiqueta `v*` ejecuta el workflow de release y publica el ZIP y su suma SHA-256.

## Despliegue

Cada push a `main` ejecuta `.github/workflows/deploy.yml` y publica en GitHub Pages. Usa una PR y exige la comprobación `build` antes de fusionar. La protección de rama debe configurarse por separado en GitHub; CI por sí sola no la impone.

En una copia de plantilla, selecciona **Settings > Pages > GitHub Actions**. El workflow configura automáticamente el usuario de GitHub permitido como propietario del repositorio, sin necesidad de la variable `VITE_OWNER_LOGIN` en repositorios personales. En uno de organización, configura esa variable de Actions con tu usuario personal. Para usar contenido ficticio, añade también `VITE_DATASET=sample` y vuelve a ejecutar el workflow. Son ajustes públicos, no secretos. Sin `VITE_DATASET=sample`, el build usa el dataset personal.

## Calidad, QoS y seguridad

No existe un SLA contractual ni una disponibilidad o latencia acreditadas por monitorización. GitHub Pages, GitHub OAuth, Cloudflare y el proveedor de IA son servicios externos. Los siguientes plazos son políticas de cancelación de solicitudes, no garantías de tiempo total de interfaz, renderizado o despliegue; tampoco abarcan la planificación de la interfaz ni las limitaciones de temporizadores del navegador.

| Operación | Política |
|---|---|
| Verificación de admin | Abortado programado a los 30 s, incluido el cuerpo de respuesta; los fallos transitorios conservan el token guardado. |
| Intercambio OAuth | 30 s en navegador y 30 s en la petición del Worker a GitHub. Un código consumido no se reintenta automáticamente. |
| Publicación | 30 s por petición; la secuencia completa no tiene un plazo global. Ante un resultado incierto se conserva el borrador y se pide revisar la rama/PR antes de reintentar. |
| IA | 60 s por petición; las respuestas vacías o malformadas se rechazan explícitamente. Se evita el envío duplicado antes del siguiente renderizado. |
| CV / PDF | Sin plazo de renderizado garantizado. Se evita generar dos PDFs simultáneos desde el botón; si falla, el PDF estático se ofrece con un aviso de posible desactualización o idioma distinto. |

- **DRY/SOLID:** separa interfaz, persistencia y migraciones, autenticación, renderizado de PDF y empaquetado. Reutiliza `AbortSignal.timeout` y el punto único de pruebas `npm test`; no añadas jerarquías de clases solo para afirmar cumplimiento SOLID. Los valores tipados predeterminados y el `public/content.json` personalizable son intencionadamente distintos.
- **Auditoría de dependencias:** ejecuta `npm audit` para todo el árbol. El empaquetador ZIP usa Yazl en lugar de la cadena Archiver/glob/minimatch afectada, transmite la salida y propaga errores de archivos y flujos. Esto no sustituye futuras auditorías.
- **Alcance de seguridad:** en la revisión de los cambios de proyecto y administración no se confirmaron vulnerabilidades explotables de código; los avisos de dependencias se abordaron por separado. No es una prueba de penetración completa, una certificación ni una prueba de ausencia de vulnerabilidades.
- **Límites de confianza:** los controles de admin son una comodidad del cliente, no control de acceso del servidor. GitHub aplica los permisos de publicación. JavaScript de este origen puede leer tokens y claves API guardados en `localStorage`; usa tokens con mínimos privilegios, endpoints de IA fiables y un perfil de navegador privado. Esto no protege frente a un origen o extensión comprometidos.
- **Operaciones:** verifica `npm test`, los builds personal y sample, el contenido del ZIP y `npm audit` antes de una release. Vuelve a desplegar el Cloudflare Worker por separado para aplicar sus cambios; subir el repositorio no lo actualiza. La disponibilidad y las Core Web Vitals necesitan monitorización externa antes de establecer o afirmar SLO.

## Privacidad

No se incluyen credenciales, tokens, números de teléfono ni rutas locales en el repositorio. Los PDF del CV y los recursos están en `public/`.

## Licencia

[MIT](LICENSE)
