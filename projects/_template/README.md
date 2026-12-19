# Project template

Copy this folder to `projects/YYYY-MM-DD-<slug>/` and add:

- `scene.html` — the three.js scene (required). It must mount in the
  studio page and enable the export button when ready.
- `preset.json` — studio preset exported from the studio page
  (captions, styling, export defaults). The renderer imports it,
  applies it, and verifies it in the DOM before exporting.
- `meta.json` — fill in the fields below.

Then add a row to `projects/README.md`, push, and start the render
manually: **Actions → Render → Run workflow** with the folder name as
the `project` input. The finished render is attached to the run as
the `out-<project>` artifact (`out.mp4` + `result.json`).

Do not commit render output — `out.mp4` and `result.json` are
gitignored.
