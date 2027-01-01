# Changelog

[Español](#registro-de-cambios-en-español)

## Unreleased

- Reorganized repository documentation in English followed by Spanish.
- Translated internal AI instructions and editor-generated PR text into English while preserving bilingual portfolio content.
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

---

# Registro de cambios en español

## Sin publicar

- Se reorganizó la documentación del repositorio en inglés seguido de español.
- Se tradujeron al inglés las instrucciones internas de IA y el texto de las PR generadas por el editor, conservando el contenido bilingüe del portfolio.
- Se actualizó myFTP a la release 1.0.0: descripción, portada de Transferir > Enviar, enlace al repositorio público e instaladores para Windows y Android.
- Se cambió el nombre del proyecto de cartera a myWallet, conservando las URL existentes y los títulos personalizados de los borradores.
- Se incorporaron las portadas publicadas a los borradores antiguos sin campos de portada ni showcase, respetando las portadas personalizadas o eliminadas.
- Se añadió una portada auténtica de myWallet para Windows en desarrollo con la pantalla bloqueada, sin datos personales ni eludir Windows Hello.
- Se actualizó la portada de weParty con una captura reciente de la pantalla de acceso nativa de la versión de prueba Windows 0.5.0, sin datos personales, y se ajustaron su descripción y pie.
- Se actualizó la portada de myMusic a una compilación local aislada de Windows 0.7 con cambios no publicados.
- Se actualizó la captura de inicio de sesión de myMusic para Windows y se ajustaron las portadas para cubrir las tarjetas.
- Se añadieron la pantalla de acceso de weParty 0.1.0 en desarrollo y la pantalla principal del prototipo de depuración de myFTP para Windows; se documentaron sus limitaciones.
- Se actualizaron las descripciones de weCall, myMusic y myCipherWallet según la documentación del código disponible; se enlazó la release privada de weCall 1.0.0 y se documentaron las limitaciones de acceso y pruebas.
- Se actualizaron las portadas de weCall y myMusic con sus pantallas de inicio de sesión para Windows y se ajustaron las capturas a las tarjetas de proyectos.
- Se sustituyeron las entradas de Portfolio y myLauncher por el catálogo de cinco apps: weCall, myMusic, weParty, myCipherWallet (nombre provisional) y myFTP, agrupadas en ocio/comunidad y utilidades.
- Se pospusieron los instaladores hasta que cada aplicación complete la v1.0, incluida la migración de la descarga antigua conocida de weCall.
- Se añadió una entrada visible para administración y errores de inicio de sesión explícitos sin borrar sesiones guardadas por fallos transitorios.
- Se limitaron las solicitudes de administración y OAuth a 30 segundos y las de IA a 60 segundos; se rechazaron tokens OAuth vacíos y respuestas de IA malformadas.
- Se impidieron trabajos duplicados de CV e IA y se hizo explícita la alternativa del CV estático.
- Se sustituyó la cadena vulnerable Archiver/glob/minimatch del empaquetado por la escritura ZIP en streaming con Yazl, manteniendo la estructura de la demo y el lanzador Unix ejecutable.
- Se centralizó el descubrimiento de pruebas en `npm test` y se documentaron límites de QoS, alcance de seguridad, requisitos de despliegue y resolución de problemas del callback OAuth.

## 0.7.0 — 2026-12-30

- Se añadieron el icono del portfolio y temas de color seleccionables.
- Se añadieron myMusic, myLauncher y myCipherWallet, con tarjetas compactas debajo de los proyectos principales.
- Se limitaron las insignias tecnológicas en las tarjetas manteniendo la lista completa en las páginas de proyecto.

## 0.65.0 — 2026-12-30

- Se actualizaron React Router y Mermaid para resolver avisos de producción, y Vite para resolver el aviso crítico del servidor de desarrollo.
- Se mantuvieron las etiquetas del diagrama como texto SVG con Mermaid 13; la opción eliminada `htmlLabels` ya no es compatible.
- Una revisión específica no justificó cambios adicionales de optimización, documentación, DRY o SOLID en esta release.
- Se aplazaron tres avisos moderados en la cadena de Archiver usada solo en desarrollo: Archiver 8 usa readdir-glob 3, que requiere minimatch `^10.2.2`; las versiones corregidas de minimatch comienzan en 11.0.1/11.0.8 y readdir-glob 4 queda fuera del rango declarado por Archiver 8. No se aplicó ningún override incompatible; las dependencias de producción pasan `npm audit`.

## 0.6.0 — 2026-12-30

Release de referencia para el portfolio actual:

- Se actualizaron el perfil bilingüe y los detalles de localidad e idiomas del CV.
- Se mejoraron las páginas de proyectos con arquitectura, capturas y metadatos localizados.
- Se añadió acceso de publicación para administración e imágenes seleccionables para tarjetas de proyectos.
- Se actualizaron los enlaces al repositorio y a GitHub Pages para `m-alex-99/myPortfolio`.
- Se excluyeron de Git la configuración local de Visual Studio y los artefactos de bases de datos.
