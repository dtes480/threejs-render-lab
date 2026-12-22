# threejs-render-lab

A headless renderer for three.js / studio HTML scenes. This repo holds
only the renderer. Content projects live in the private Mechly repo
(`damartripamungkas/mechly-shorts-studio-sandbox`, folder `projects/`,
moved there 2026-12-22) and are fetched at render time — no new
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
projects/        fetched from the Mechly repo, gitignored, never commit
  <project>/     one folder per scene project
    scene.html    the three.js scene (required)
    preset.json   studio preset: captions, styling, export defaults
    meta.json     title, duration, status
scripts/
  fetch-project.sh  fetch one project from Mechly for local renders
.github/workflows/
  render.yml      manual render workflow (workflow_dispatch only)
```

## Adding a project

Projects are added in the Mechly repo, not here: copy
`projects/_template/` there to `projects/NN-YYYY-MM-DD-<slug>/`, drop in
`scene.html` and `preset.json`, fill in `meta.json`, add a row to the
index in `projects/README.md`, and push Mechly.

Pushing never starts a render.

## Secret setup (one time, repo owner)

The workflow reads the private Mechly repo with the
`MECHLY_REPO_TOKEN` Actions secret in this repo:

1. On the Mechly owner's GitHub account, create a fine-grained
   personal access token scoped to only
   `damartripamungkas/mechly-shorts-studio-sandbox` with
   **Contents: Read-only** permission.
2. In this repo: **Settings → Secrets and variables → Actions →
   New repository secret**, name `MECHLY_REPO_TOKEN`, value = that
   token.

Without the secret the fetch step fails and no render starts. Never
commit a token to either repo.

## Rendering

On GitHub: **Actions → Render → Run workflow**, enter the project
folder name (e.g. `01-2026-12-19-gas-nozzle`). When the run finishes,
download the `out-<project>` artifact — it contains `out.mp4` and
`result.json`. Renders of the same project are queued, not cancelled,
via a per-project concurrency group.

Locally (Node.js 22+), fetch the project first, then render:

```bash
npm ci
npx playwright install msedge
MECHLY_REPO_TOKEN=<read-only PAT> scripts/fetch-project.sh 01-2026-12-19-gas-nozzle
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
