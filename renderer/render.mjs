// Headless renderer for three.js / studio HTML scenes.
//
// Usage:
//   PROJECT=01-2026-12-19-gas-nozzle node renderer/render.mjs
//   node renderer/render.mjs 01-2026-12-19-gas-nozzle
//
// The project folder must exist under projects/ and contain scene.html
// (preset.json is optional). The studio page in renderer/studio.html is
// loaded in headless Edge via Playwright, the scene is mounted, the
// preset is imported and verified, and the export is driven through the
// studio UI. Output lands in the project folder:
//   projects/<project>/out.mp4
//   projects/<project>/result.json
//
// Optional environment overrides: FIT_LEVEL (default 0),
// EXPORT_CODEC (vp9), EXPORT_FPS (60), EXPORT_RES (1080x1920),
// EXPORT_BITRATE (14000000), PORT (8000).

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const project = process.env.PROJECT || process.argv[2];
if (!project || !/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(project) || project.includes('..')) {
  console.error('Usage: PROJECT=<folder under projects/> node renderer/render.mjs');
  process.exit(2);
}

const projectDir = join(repoRoot, 'projects', project);
const scenePath = join(projectDir, 'scene.html');
const presetPath = join(projectDir, 'preset.json');
const studioPath = join(repoRoot, 'renderer', 'studio.html');

if (!existsSync(scenePath)) {
  console.error(`Scene not found: projects/${project}/scene.html`);
  process.exit(2);
}
const hasPreset = existsSync(presetPath);
console.log(`project=${project} preset=${hasPreset ? 'yes' : 'no'}`);

// Serve fixed routes so the studio page can fetch scene/preset by the
// same relative names regardless of where files live in the repo.
const routes = new Map([
  ['/studio.html', studioPath],
  ['/scene.html', scenePath],
  ['/preset.json', presetPath],
]);
const server = createServer((req, res) => {
  const path = decodeURIComponent(req.url.split('?')[0]);
  const file = routes.get(path);
  if (!file || !existsSync(file)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, {
    'Content-Type': path.endsWith('.html') ? 'text/html' : 'application/json',
  });
  res.end(readFileSync(file));
});
const port = Number(process.env.PORT || 8000);
await new Promise((resolveListen) => server.listen(port, '127.0.0.1', resolveListen));

const t0 = Date.now();
// Imported after argument validation so usage errors are readable
// even before dependencies are installed.
const { chromium } = await import('playwright');
const browser = await chromium.launch({
  channel: 'msedge',
  headless: true,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'],
});
const page = await browser.newPage({ acceptDownloads: true });
page.on('dialog', (d) => d.accept());
page.on('console', (m) => { if (m.type() === 'error') console.log('[console]', m.text()); });
page.on('pageerror', (e) => console.log('[pageerror]', e.message));

await page.goto(`http://127.0.0.1:${port}/studio.html`, { waitUntil: 'domcontentloaded' });
// The scene is a separate file; the studio's built-in demo is not the scene.
await page.setInputFiles('#file-html-upload', scenePath);
await page.waitForFunction(
  () => !document.getElementById('btn-export-mp4').disabled,
  null,
  { timeout: 180000 },
);
console.log('scene mounted, export enabled');

let presetStatus = null;
if (hasPreset) {
  // Import the project preset and apply it BEFORE export; verify via DOM status.
  await page.evaluate(async () => {
    const text = await (await fetch('preset.json')).text();
    const file = new File([text], 'preset.json', { type: 'application/json' });
    const dt = new DataTransfer(); dt.items.add(file);
    const input = document.getElementById('file-preset-import');
    input.files = dt.files;
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });
  await page.waitForFunction(
    () => /diimport & diterapkan|gagal/i.test(document.getElementById('preset-status')?.textContent || ''),
    null,
    { timeout: 120000 },
  );
  const presetImportStatus = await page.evaluate(
    () => document.getElementById('preset-status').textContent,
  );
  console.log('preset import status:', presetImportStatus);
  if (/gagal/i.test(presetImportStatus)) { console.log('PRESET FAILED'); process.exit(1); }

  await page.evaluate(() => document.getElementById('btn-preset-apply').scrollIntoView({ block: 'center' }));
  try { await page.click('#btn-preset-apply', { force: true, timeout: 10000 }); }
  catch { await page.evaluate(() => document.getElementById('btn-preset-apply').click()); }
  await page.waitForFunction(
    () => /diterapkan|gagal/i.test(document.getElementById('preset-status')?.textContent || ''),
    null,
    { timeout: 120000 },
  );
  presetStatus = await page.evaluate(() => {
    const s = document.getElementById('preset-select');
    return document.getElementById('preset-status').textContent +
      ' | selected=' + (s.options[s.selectedIndex]?.textContent || '');
  });
  console.log('preset applied:', presetStatus);
  if (/gagal/i.test(presetStatus) || !/selected=\S/.test(presetStatus)) {
    console.log('PRESET NOT VERIFIED, aborting'); process.exit(1);
  }
}

// Fit level before export (0 = close camera, no pull-back).
const fitWanted = process.env.FIT_LEVEL || '0';
await page.evaluate((value) => {
  const el = document.getElementById('fit-level-select');
  el.value = value;
  el.dispatchEvent(new Event('input', { bubbles: true }));
  el.dispatchEvent(new Event('change', { bubbles: true }));
}, fitWanted);
const fitLevel = await page.evaluate(() => document.getElementById('fit-level-select').value);
console.log('fit level set:', fitLevel);
if (fitLevel !== fitWanted) { console.log('FIT NOT VERIFIED, aborting'); process.exit(1); }

// Defaults in the HTML are 30fps / 8Mbps, so set every value explicitly.
// After scene mount the export panel re-renders and Playwright's
// selectOption stability check times out; set via DOM + change event instead.
const wanted = {
  codec: process.env.EXPORT_CODEC || 'vp9',
  fps: process.env.EXPORT_FPS || '60',
  res: process.env.EXPORT_RES || '1080x1920',
  bitrate: process.env.EXPORT_BITRATE || '14000000',
};
await page.evaluate((values) => {
  const set = (id, v) => {
    const el = document.getElementById(id);
    el.value = v;
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  };
  set('export-codec', values.codec);
  set('export-fps', values.fps);
  set('export-res', values.res);
  set('export-bitrate', values.bitrate);
}, wanted);
const settings = await page.evaluate(() => ({
  codec: document.getElementById('export-codec').value,
  fps: document.getElementById('export-fps').value,
  res: document.getElementById('export-res').value,
  bitrate: document.getElementById('export-bitrate').value,
}));
console.log('settings', JSON.stringify(settings));

const downloadPromise = page
  .waitForEvent('download', { timeout: 5 * 60 * 60 * 1000 })
  .catch(() => null);
// Latest studio UI may keep the button animating/covered after scene mount;
// Playwright's stability check timed out, so scroll + force click, DOM click as fallback.
await page.evaluate(() => document.getElementById('btn-export-mp4').scrollIntoView({ block: 'center' }));
try {
  await page.click('#btn-export-mp4', { force: true, timeout: 15000 });
} catch {
  await page.evaluate(() => document.getElementById('btn-export-mp4').click());
}
console.log('export clicked');

let last = '';
const poll = setInterval(async () => {
  try {
    const s = await page.evaluate(() => ({
      frames: document.getElementById('stat-frames')?.textContent,
      fps: document.getElementById('stat-fps')?.textContent,
      eta: document.getElementById('stat-eta')?.textContent,
      status: document.getElementById('export-status-title')?.textContent,
      desc: document.getElementById('export-status-desc')?.textContent,
    }));
    const line = JSON.stringify(s);
    if (line !== last) { last = line; console.log(`[${Math.round((Date.now() - t0) / 1000)}s]`, line); }
    if (s.status && /gagal|error|failed/i.test(s.status)) {
      console.log('EXPORT FAILED, exiting early');
      writeFileSync(
        join(projectDir, 'result.json'),
        JSON.stringify({ project, settings, ...s, file: null, elapsedSec: Math.round((Date.now() - t0) / 1000) }, null, 2),
      );
      process.exit(1);
    }
  } catch { /* page busy between polls */ }
}, 10000);

const download = await downloadPromise;
clearInterval(poll);
const finalState = await page.evaluate(() => ({
  frames: document.getElementById('stat-frames')?.textContent,
  fps: document.getElementById('stat-fps')?.textContent,
  eta: document.getElementById('stat-eta')?.textContent,
  status: document.getElementById('export-status-title')?.textContent,
  desc: document.getElementById('export-status-desc')?.textContent,
})).catch(() => ({}));
let file = null;
if (download) {
  file = 'out.mp4';
  await download.saveAs(join(projectDir, file));
}
const result = {
  project,
  settings,
  fitLevel,
  preset: presetStatus,
  ...finalState,
  file,
  elapsedSec: Math.round((Date.now() - t0) / 1000),
};
writeFileSync(join(projectDir, 'result.json'), JSON.stringify(result, null, 2));
console.log('RESULT', JSON.stringify(result));
await browser.close();
server.close();
// Explicit exit is mandatory: the static http server above can keep the
// event loop alive, so without this the process hangs after a finished
// export (an earlier run looked "in progress" for hours after RESULT).
process.exit(download ? 0 : 1);
