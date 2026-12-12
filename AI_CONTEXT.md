# AI context

This project is made with [lupine.js](https://github.com/uuware/lupine.js). Before changing code, read the skill `.agents/skills/lupine-framework/SKILL.md` and the references it points to (native apps, the web, the API, styles and themes).

- `apps/lupine-pdf-editor/app`: the app. The page around the editor (header, menu, settings, about) is lupine.native.components; the editor (`PEditor` of lupine.web.components) is in `src/pages/editor.tsx`, which has the JSX of lupine.web because the editor needs the DOM. For now the app is only for the web.
- `apps/lupine-pdf-editor/web`: the page of the site (lupine.web), with the app in it; `web/src/lupine-pdf-editor` is the page for GitHub Pages (`npm run build`, then `npm run cp-docs`).
- `apps/lupine-pdf-editor/api`: the API of the app (lupine.api).
- `apps/server`: the server that runs the apps of `APPS` in `.env`.
