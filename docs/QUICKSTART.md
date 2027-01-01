# Quick start / Inicio rápido

[English](#english) · [Español](#español)

## English

**Requirements:** Node.js 20 or later and npm; Git to clone. The ZIP only needs Node.js. GitHub sign-in and external fonts require a connection.

1. Click **Use this template** on GitHub, create your repository and clone it. In the copy, select **Settings > Pages > GitHub Actions**. Deployment automatically detects the repository owner, so `VITE_OWNER_LOGIN` is not needed. For an organization-owned repository, set that variable under **Settings > Secrets and variables > Actions > Variables** to your personal GitHub username. To publish fictional data, also create `VITE_DATASET=sample` and rerun the deployment workflow. These are public settings, never tokens.
2. Run `npm install`. Create `.env.local` at the root with `VITE_DATASET=sample` and `VITE_OWNER_LOGIN=your-username` on separate lines.
3. Run `npm run dev` and open the displayed URL. You should see “Nombre Apellido”, fictional projects and the ES/EN selector; **Download CV** generates a PDF with those values. To access the tools, visit `#/admin` and use your own token without extra permissions. Alternatively, configure [OAuth](#oauth--github-login-optional--opcional) to sign in with GitHub.

**Troubleshooting:** if original content appears, check `VITE_DATASET=sample`, restart Vite and rebuild; changing variables does not alter an existing deployment. If sign-in fails, check the configured username, connection and token. If port 4173 is in use, stop the process using it or run the site with `npm run dev`. Extract the ZIP completely before opening `start.bat` or running `./start.sh`.

The admin gate only hides UI controls: **it is not real security**. Edits are saved in the browser, not published automatically. Never share tokens or keys. Sample mode does not load `public/content.json`: replace the data in `src/data/sample/` to customize it.

In edit mode, you can edit the profile location separately in Spanish and English, maintain technical and soft skills, add optional localized (ES/EN) locations to experience, education and training entries, and manage each project's architecture blocks, connections and screenshots. Locations appear in the generated CV when set. Older data retains its original profile location in both languages until edited. The **Skills** section is shown only in edit mode.

Older drafts are migrated when loaded: LTE, Portfolio and myLauncher are retired, and the catalog of weCall, myMusic, weParty (leisure/community) and myWallet, myFTP (utilities) is added once. The old myCipherWallet name is changed to myWallet without replacing custom titles or changing the existing slug. Custom data is preserved and the known pre-v1.0 weCall installer is replaced with the current link when available. Installers and instructions are added manually once each app completes v1.0. For screenshots, put image files under `public/`, enter relative paths and add captions in both languages.

weCall 1.0.0 has a Windows installer and Android APK in its private repository; visitors need access to download them. The weCall, myMusic and weParty 0.5.0 test-release cover images show their Windows sign-in interfaces; the myMusic screenshot is a local 0.7 build with unreleased changes, rendered in an isolated WPF host using demonstration data. myFTP 1.0.0 shows its Windows Transfer > Send tab and has public Windows and Android downloads in [myFTP-app](https://github.com/m-alex-99/myFTP-app/releases/tag/v1.0.0). myWallet shows its Windows development client's locked screen while verifying Windows Hello; it is not a 1.0.0 release and Android screenshots remain blocked. Existing local drafts preserve their customized content and can therefore show older descriptions until edited or restored.

In a project's showcase, select **Use on project card** to choose its summary image. Select it again to clear it; changes are saved in the draft and published with the content.

**Tests and publishing:** run the tests, build and demo packaging before publishing:

```bash
npm test
npm run build
npm run package:demo
```

Export `content.json` from edit mode, place it in `public/content.json` with any new assets, and open a pull request to `main`. CI runs the tests, build and packaging; merging the reviewed pull request triggers the GitHub Pages deployment workflow.

Alternatively, use the publish arrow in the header between the AI and edit controls, or **Publicar cambios** in the editing toolbar. These controls are only available to the administrator (not in sample mode). They create a branch and PR with the current content, without merging or writing directly to `main`. Sign in with a GitHub token restricted to this repository with **Contents** and **Pull requests** read/write permissions; login-only OAuth does not grant these permissions. Review and merge the PR, then wait for deployment: visitors opening the shared link will see the updated descriptions. The draft is preserved. Commit new image files separately. Deployment sets `VITE_GITHUB_REPOSITORY` automatically; for local builds use `owner/repo`.

The template also copies the original repository's data and assets into its source, although the sample build excludes them. Remove or replace them in your copy before sharing it; the demo ZIP does not include them.

## OAuth / GitHub login (optional / opcional)

**EN:** To show **Continue with GitHub**, register your own OAuth app in [GitHub Developer Settings](https://github.com/settings/developers) and deploy `oauth-worker/worker.mjs` to Cloudflare Workers. Free-plan limits and terms can change. Never commit or share the client secret.

1. Set the OAuth app's homepage and callback URL to the exact portfolio base URL, e.g. `https://user.github.io/repository/` (without `#/admin`). Create a client secret.
2. Configure the Worker with `CALLBACK_URL` (the same exact base URL), `GITHUB_CLIENT_ID`, and `GITHUB_CLIENT_SECRET` as a Worker **secret**. Deploy it and copy its HTTPS URL.
3. Set GitHub Actions variables `VITE_GITHUB_CLIENT_ID`, `VITE_OAUTH_EXCHANGE_URL`, and `VITE_OAUTH_CALLBACK_URL` to the client ID, Worker URL, and the exact callback URL used by the OAuth app and Worker, then rerun the Pages workflow. The authorized account must match the configured owner. Each copy needs its own app and Worker.

The Worker accepts only requests from the callback origin. Local testing requires a separate app and Worker configured for the local origin and callback. OAuth tokens can expire; sign in again. Manual token login remains available if OAuth is not configured.

### Invalid Redirect URI

**EN:** “Invalid Redirect URI” is a callback mismatch, not an expired-token diagnosis. Match the OAuth app's client ID and exact callback with the frontend and Worker's configuration. This repository uses `https://m-alex-99.github.io/myPortfolio/`, without `#/admin`, not the old `/portfolio/` path. Frontend and Worker changes require their respective deployments; then start a fresh login attempt.

## Español

**Requisitos:** Node.js 20 o posterior y npm; Git para clonar. Para el ZIP solo hace falta Node.js. El inicio de sesión de GitHub y las fuentes externas requieren conexión.

1. Pulsa **Use this template** en GitHub, crea tu repositorio y clónalo. En la copia, configura **Settings > Pages > GitHub Actions**. El despliegue detecta automáticamente el propietario del repositorio, por lo que no necesitas configurar `VITE_OWNER_LOGIN`. Si el repositorio pertenece a una organización, crea esa variable en **Settings > Secrets and variables > Actions > Variables** con tu usuario personal de GitHub. Para publicar los datos ficticios, crea también `VITE_DATASET=sample` y ejecuta de nuevo el workflow. Son valores de configuración públicos, nunca tokens.
2. Ejecuta `npm install`. Crea `.env.local` en la raíz con `VITE_DATASET=sample` y `VITE_OWNER_LOGIN=tu-usuario` en líneas separadas.
3. Ejecuta `npm run dev` y abre la URL indicada. Deberías ver «Nombre Apellido», proyectos ficticios y el selector ES/EN; **Descargar CV** genera un PDF con esos datos. Para abrir las herramientas visita `#/admin` y usa un token propio sin permisos adicionales. También puedes configurar [OAuth](#oauth--acceso-con-github-opcional) para entrar con GitHub.

**Problemas habituales:** si aparece el contenido original, revisa `VITE_DATASET=sample`, reinicia Vite y vuelve a compilar; los cambios de variables no modifican builds ya publicados. Si no puedes iniciar sesión, comprueba el usuario configurado, la conexión y el token. Si el puerto 4173 está ocupado, detén el proceso que lo usa o ejecuta la web con `npm run dev`. Para el ZIP, descomprímelo completamente antes de abrir `start.bat` o ejecutar `./start.sh`.

El filtro de admin solo oculta controles en la interfaz: **no es seguridad real**. Los cambios se guardan en el navegador; no se publican automáticamente. No compartas tokens ni claves. El modo sample no carga `public/content.json`: sustituye los datos de `src/data/sample/` para personalizarlo.

En el modo de edición puedes editar la localidad del perfil por separado en español e inglés, mantener las habilidades técnicas y blandas, añadir localidades opcionales (ES/EN) a las entradas de experiencia, educación y formación, y gestionar los bloques de arquitectura, sus conexiones y las capturas de cada proyecto. Las localidades aparecen en el CV generado cuando están definidas. Los datos antiguos conservan su localidad original en ambos idiomas hasta que se editen. La sección **Habilidades** solo se muestra en el modo de edición.

Los borradores antiguos se migran al cargarse: se retiran LTE, Portfolio y myLauncher, y se incorpora una sola vez el catálogo weCall, myMusic, weParty (ocio/comunidad) y myWallet, myFTP (utilidades). El nombre anterior myCipherWallet se cambia a myWallet sin sustituir títulos personalizados ni cambiar el slug existente. Se conservan los datos personalizados y se sustituye el instalador conocido de weCall anterior a v1.0 por el enlace actual, si está disponible. Los instaladores y las instrucciones se añaden manualmente cuando cada app completa su v1.0. Para las capturas, guarda los archivos bajo `public/`, introduce rutas relativas y añade pies localizados en ambos idiomas.

weCall 1.0.0 tiene un instalador Windows y un APK Android en su repositorio privado; los visitantes necesitan acceso para descargarlos. Las portadas de weCall, myMusic y la versión de prueba weParty 0.5.0 muestran sus pantallas de inicio de sesión para Windows; la captura de myMusic corresponde a una compilación local 0.7 con cambios no publicados, generada en un host WPF aislado con datos de demostración. myFTP 1.0.0 muestra su pestaña Windows Transferir > Enviar y tiene descargas públicas para Windows y Android en [myFTP-app](https://github.com/m-alex-99/myFTP-app/releases/tag/v1.0.0). myWallet muestra la pantalla bloqueada de su cliente Windows en desarrollo mientras verifica Windows Hello; no es una release 1.0.0 y las capturas Android siguen bloqueadas. Los borradores locales conservan su contenido personalizado y pueden mostrar descripciones anteriores hasta que se editen o restauren.

En el showcase de un proyecto, pulsa **Usar en la tarjeta** para elegir su imagen de resumen. Pulsa de nuevo para quitarla; los cambios se guardan en el borrador y se publican junto con el contenido.

**Pruebas y publicación:** ejecuta las pruebas, el build y el empaquetado de demo antes de publicar:

```bash
npm test
npm run build
npm run package:demo
```

Exporta `content.json` desde el modo de edición, colócalo en `public/content.json` junto con los nuevos recursos y abre una pull request a `main`. CI ejecuta las pruebas, el build y el empaquetado; al fusionar la pull request revisada, el workflow despliega en GitHub Pages.

También puedes usar la flecha de publicación en la cabecera, entre IA y edición, o **Publicar cambios** en la barra de edición. Estos controles solo están disponibles para el administrador (no en sample). Crean una rama y una PR con el contenido actual, sin fusionarla ni modificar `main` directamente. Inicia sesión con un token de GitHub limitado al repositorio con **Contents** y **Pull requests** en lectura y escritura; el OAuth de inicio de sesión no concede estos permisos. Revisa y fusiona la PR y espera al despliegue: entonces tus amigos verán las nuevas descripciones al abrir el enlace. El borrador se conserva. Los archivos de imagen nuevos se añaden al repositorio por separado. El despliegue configura `VITE_GITHUB_REPOSITORY` automáticamente; en local, utiliza `propietario/repositorio`.

La plantilla copia también los datos y archivos originales del repositorio en su código fuente, aunque el build sample los excluye. Elimínalos o sustitúyelos en tu copia antes de compartirla; el ZIP de demostración no los incluye.

## OAuth / acceso con GitHub (opcional)

**ES:** Para mostrar «Continuar con GitHub» necesitas una cuenta de Cloudflare Workers y registrar una OAuth App propia en [GitHub Developer Settings](https://github.com/settings/developers). El plan gratuito de Workers tiene límites y sus condiciones pueden cambiar. La app solicita autorización explícita y no pide permisos adicionales. No subas secretos al repositorio ni los pegues en el chat.

1. Registra una OAuth App. Configura su **Homepage URL** y **Authorization callback URL** con la URL base exacta del portfolio, por ejemplo `https://usuario.github.io/repositorio/` (sin `#/admin`). Copia el Client ID y crea un Client Secret.
2. Despliega `oauth-worker/worker.mjs` como Worker en Cloudflare, por ejemplo desde el panel **Workers & Pages**. Configura las variables `CALLBACK_URL` con la URL base exacta y `GITHUB_CLIENT_ID` con el Client ID. Añade `GITHUB_CLIENT_SECRET` como **secret** del Worker, no como variable pública. Despliega de nuevo y anota su URL HTTPS.
3. En GitHub, en **Settings > Secrets and variables > Actions > Variables**, configura `VITE_GITHUB_CLIENT_ID` con el Client ID, `VITE_OAUTH_EXCHANGE_URL` con la URL HTTPS del Worker y `VITE_OAUTH_CALLBACK_URL` con la misma URL exacta usada en la OAuth App y en `CALLBACK_URL`. Ejecuta de nuevo el workflow de Pages. En `#/admin`, pulsa **Continuar con GitHub**, autoriza la app y vuelve al portfolio. La cuenta autorizada debe coincidir con `VITE_OWNER_LOGIN` o con el propietario del repositorio.

La configuración del Worker solo acepta solicitudes desde el origen de `CALLBACK_URL`. Para pruebas locales necesitas una OAuth App y un Worker configurados para el origen y callback locales; no reutilices una URL de producción. Cada copia debe configurar su propia app y servicio. Las credenciales OAuth son distintas del token de IA. La sesión puede caducar; vuelve a autorizarla. Sin configurar OAuth sigue disponible el acceso manual.

### URI de redirección no válida

**ES:** «The redirect_uri is not associated with this application» indica una ruta de retorno incorrecta, no un token caducado. Comprueba que el Client ID de la OAuth App coincide con `VITE_GITHUB_CLIENT_ID` y que su **Authorization callback URL**, `VITE_OAUTH_CALLBACK_URL` (si se configura) y el `CALLBACK_URL` del Worker usan la misma URL base exacta, sin `#/admin`. En este repositorio es `https://m-alex-99.github.io/myPortfolio/`, no la antigua ruta `/portfolio/`. Actualiza también la Homepage URL de la OAuth App. No compartas el Client Secret ni los tokens.

Si cambias variables del frontend, vuelve a desplegar Pages. Si cambias el código o variables del Worker, vuelve a desplegarlo en Cloudflare por separado. Después inicia un intento nuevo desde `/admin`; no reutilices un código de autorización ya consumido. Un token caducado se rechaza en la verificación de cuenta y requiere autorizar de nuevo.
