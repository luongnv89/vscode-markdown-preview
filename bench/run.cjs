'use strict';
// One measured run of one benchmark scenario, in a fresh process so no
// in-process cache or module singleton carries over between runs.
//   node bench/run.cjs <repoRoot> <render|sanitize|landing> [goldenDir]
// Prints one JSON line {scenario, ms}. With goldenDir, writes the scenario's
// output there for golden-output comparison.
const fs = require('node:fs');
const path = require('node:path');
const { performance } = require('node:perf_hooks');
const { spawnSync } = require('node:child_process');
const zlib = require('node:zlib');

const [root, scenario, goldenDir] = process.argv.slice(2);
const inputs = path.join(__dirname, 'inputs');
const corpus = fs.readFileSync(path.join(inputs, 'corpus.md'), 'utf8');

// The preview's default PreviewConfig (package.json contributes defaults).
const CONFIG = {
  typographer: true,
  lineBreaks: false,
  enableMermaid: true,
  enableExcalidraw: true,
  enableCheckboxes: true,
  enableKatex: true,
};

function emit(name, content) {
  if (goldenDir) {
    fs.mkdirSync(goldenDir, { recursive: true });
    fs.writeFileSync(path.join(goldenDir, name), content);
  }
}

async function main() {
  let ms;
  if (scenario === 'render') {
    // Preview render path: what MarkdownEngine.render does per update, through
    // the shared vscode-free core (frontmatter card + markdown-it pipeline).
    const t0 = performance.now();
    const core = require(path.join(root, 'dist', 'markdownCore.js'));
    const md = core.createMarkdownIt(CONFIG);
    const fm = core.parseFrontmatter(corpus);
    const card = fm.frontmatter ? core.renderFrontmatterHtml(fm.frontmatter, (s) => s) : '';
    const html = card + md.render(fm.body, { lineOffset: fm.linesConsumed });
    const needs = core.detectVendorNeeds(html, CONFIG);
    ms = performance.now() - t0;
    emit('render.html', html);
    emit('needs.json', JSON.stringify(needs));
  } else if (scenario === 'sanitize') {
    // Export path: DOMPurify-over-jsdom sanitization of the rendered body.
    // Gzipped: the repo's pre-commit hook rejects files over 500 KB.
    const rendered = zlib
      .gunzipSync(fs.readFileSync(path.join(inputs, 'rendered.html.gz')))
      .toString('utf8');
    const t0 = performance.now();
    const { sanitizeExportHtml } = require(path.join(root, 'out', 'export', 'htmlSanitizer.js'));
    const clean = await sanitizeExportHtml(rendered);
    ms = performance.now() - t0;
    emit('sanitized.html', clean);
  } else if (scenario === 'landing') {
    // The landing-page generator CLI, end to end (writes docs/index.html).
    const t0 = performance.now();
    const r = spawnSync(process.execPath, [path.join(root, 'scripts', 'generate-landing.cjs')], {
      cwd: root,
      encoding: 'utf8',
    });
    ms = performance.now() - t0;
    if (r.status !== 0) throw new Error('generate-landing failed: ' + r.stderr);
    emit('landing.stdout', r.stdout + r.stderr);
    emit('index.html', fs.readFileSync(path.join(root, 'docs', 'index.html')));
  } else {
    throw new Error('unknown scenario ' + scenario);
  }
  process.stdout.write(JSON.stringify({ scenario, ms }) + '\n');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
