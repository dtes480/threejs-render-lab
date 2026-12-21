# threejs-render-lab

A headless renderer for three.js / studio HTML scenes. One repo holds
the renderer and every scene project, organized by folder — no new
repository per render.

The renderer drives the studio page (`renderer/studio.html`) in
headless Microsoft Edge via Playwright: it mounts the project's
`scene.html`, imports and verifies the project's `preset.json`, sets
the export options explicitly, clicks export, and saves the result as
`out.mp4` plus a `result.json` report in the project folder.

## Layout

```
renderer/
  render.mjs      the renderer (parameterized by project)
  studio.html     the studio page it drives
projects/
  _template/      copy this to start a new project
  <date>-<slug>/  one folder per scene project
    scene.html    the three.js scene (required)
    preset.json   studio preset: captions, styling, export defaults
    meta.json     title, duration, status
.github/workflows/
  render.yml      manual render workflow (workflow_dispatch only)
```

## Adding a project

1. Copy `projects/_template/` to `projects/YYYY-MM-DD-<slug>/`.
2. Drop in `scene.html` and `preset.json`, fill in `meta.json`.
3. Add a row to the index in `projects/README.md` and push.

Pushing never starts a render.

## Rendering

On GitHub: **Actions → Render → Run workflow**, enter the project
folder name (e.g. `01-2026-12-19-gas-nozzle`). When the run finishes,
download the `out-<project>` artifact — it contains `out.mp4` and
`result.json`. Renders of the same project are queued, not cancelled,
via a per-project concurrency group.

Locally (Node.js 22+):

```bash
npm ci
npx playwright install msedge
PROJECT=01-2026-12-19-gas-nozzle npm run render
```

Optional environment overrides: `FIT_LEVEL` (default `0`),
`EXPORT_CODEC` (`vp9`), `EXPORT_FPS` (`60`), `EXPORT_RES`
(`1080x1920`), `EXPORT_BITRATE` (`14000000`).

The renderer verifies each step in the studio DOM — scene mounted,
preset imported and applied, fit level, export settings — and aborts
instead of exporting with the wrong configuration. Progress (frame
count, fps, ETA) is logged every 10 seconds while exporting.

## License

[MIT](LICENSE)
