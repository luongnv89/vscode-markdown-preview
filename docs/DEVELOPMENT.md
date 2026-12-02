# Development Guide

## Environment

- **Node.js**: use **Node 24** (the version CI pins in `.github/workflows/ci.yml` and `.github/workflows/pages.yml`) or any newer LTS. The maintainer develops on Node v26.7.0, so newer majors work too.
- The runtime is declared as `engines.node` (`>=24.0.0`) in `package.json` and pinned by `.nvmrc` (`24`, the CI version) — `nvm use` picks it up automatically. There is still **no `.env.example`** — nothing to copy; clone and install.
- **npm** ships with Node; no global packages are required.

## Setup

```bash
git clone https://github.com/luongnv89/vscode-markdown-preview.git
cd vscode-markdown-preview
npm ci
```

`npm ci` performs a clean, reproducible install from `package-lock.json` — the same step CI runs. Use `npm install` only when you are intentionally changing dependencies.

## Development Workflow

### Watch Mode

```bash
npm run watch
```

This runs Webpack in watch mode, automatically rebuilding on file changes.

### Debug in VS Code

1. Open the project in VS Code
2. Press `F5` (or **Run > Start Debugging**)
3. This launches an **Extension Development Host** window
4. Open any `.md` file and press `Cmd+Shift+V` / `Ctrl+Shift+V`

The debug configuration is in `.vscode/launch.json`.

### Build for Production

```bash
npm run package
```

This creates an optimized build with hidden source maps in `dist/`.

## Key Scripts

| Script          | Command                 | Description                                                                                                            |
| --------------- | ----------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `compile`       | `npm run compile`       | One-time Webpack development build into `dist/`                                                                        |
| `watch`         | `npm run watch`         | Webpack watch mode — rebuilds `dist/` on file changes                                                                  |
| `package`       | `npm run package`       | Production build (`webpack --mode production --devtool hidden-source-map`) into `dist/`                                |
| `lint`          | `npm run lint`          | oxlint check over `src/` and `webview/` (native linter; config `.oxlintrc.json`)                                       |
| `format:check`  | `npm run format:check`  | Prettier check over the whole repo (same gate CI runs)                                                                 |
| `build:landing` | `npm run build:landing` | Regenerates the landing page at `docs/index.html` — a generated, gitignored file, so it never dirties the working tree |
| `test`          | `npm test`              | Builds the extension + `src/test/` into `out/`, then runs the Mocha suite inside an Extension Development Host         |
| `coverage`      | `npm run coverage`      | Same Electron-hosted Mocha run as `npm test`, wrapped by `c8` to print line coverage over `src/`                       |

### Type checking

CI runs two TypeScript checks; run both before pushing:

```bash
npx tsc --noEmit -p tsconfig.json          # extension host (src/)
npx tsc --noEmit -p tsconfig.webview.json  # webview (webview/)
```

### Prettier is pinned to exactly 3.8.5

`package.json` pins `prettier` to `3.8.5` with no range operator — deliberately, because every newer release corrupts markdown this repository cares about (issue #160):

- **3.9.0–3.9.8 hit upstream prettier/prettier#20135**: ordinary dollar text across code spans loses its spacing — `plus \`$BAR\` from \`c.sh\`` comes out as `plus \`$BAR\`from\`c.sh\``.
- **3.9.9 fixed that ordinary-dollar regression but introduced the single-dollar inline KaTeX rewrite.** `npm run format` turns `$\alpha^*$ and $\beta^*$` into `$\alpha^_$ and $\beta^_$` and `$\hat{x}_i$` into `$\hat{x}\_i$` — the formatter treats the math as ordinary markdown emphasis/underscores and destroys it. Verified still present in **3.9.9**, **3.9.10**, and **3.10.1** (the latest release at the time of the pin), so 3.10.x is not an upgrade path either.
- The whole 3.9.0–3.9.9 range is inside the security advisory **GHSA-4cm8-f57v-mqm6**.

Prettier 3.8.5 is the newest release that preserves both inputs byte-for-byte and sits outside the advisory's affected range. `npm run check:docs` (which CI runs) executes both probes against the locally installed Prettier, so any Dependabot or manual bump that reintroduces either corruption fails CI before it can reformat the docs — review such PRs by running the probes, not by merging green-looking metadata.

**Removal condition:** upgrade the pin only when an upstream release both preserves single-dollar inline math (or provides an official escape hatch for it) and does not reintroduce the ordinary-dollar or security regressions — confirm by running `npm run check:docs` against the candidate version before merging the bump.

### `npm test`

`npm test` runs the `pretest` hook first (`npm run compile && npm run compile:test`), which builds the extension with Webpack and compiles `src/test/` with `tsconfig.test.json` into `out/test/` (source modules the tests import are loose-compiled alongside it under `out/`). `out/test/runTest.js` then uses `@vscode/test-electron` to download VS Code into `.vscode-test/` (gitignored), launches an Extension Development Host, and runs the Mocha suite in `src/test/suite/` (TDD `suite`/`test` style). The first run downloads VS Code (~300 MB); later runs reuse the cached copy. Recorded baseline: **433/433 passing**.

### `npm run coverage`

`npm run coverage` runs the identical build + Electron-hosted Mocha suite as `npm test` (the `precoverage` hook mirrors `pretest`), wrapped by `c8` so V8 coverage is collected from the extension host process. Scope is configured in `.c8rc.json`: `src/**` minus `src/test/**`, remapped to TypeScript sources via source maps, with reports written to `coverage/` (gitignored). The run prints a per-file table and a summary whose `Lines` row is the recorded coverage figure: **87.06%** (raised from the 9.75% pre-improvement baseline). `.c8rc.json` also sets `check-coverage` with `lines: 87`, so the command exits non-zero — locally and in the CI `Run coverage` step — if line coverage regresses below the measured figure.

### `npm run build:landing` writes `docs/index.html`

`build:landing` runs `scripts/generate-landing.cjs`, which renders `docs/landing.md` into the generated file `docs/index.html`. The file is **gitignored** — a fresh checkout does not contain it, and CI never compares it against the commit. The Pages workflow regenerates it on every deploy, so running the command locally is always safe and its output is never committed.

The generator renders through the shared engine: webpack emits `dist/markdownCore.js` (the CommonJS build of `src/markdownCore.ts`, the vscode-free pipeline `src/markdownEngine.ts` delegates to) and the script `require()`s it. `npm run compile`/`package` must therefore run first — on a fresh checkout `dist/` does not exist and the script fails fast with a message saying so.

## Debugging Tips

### Extension Host Logs

Open **Output** panel in VS Code (`Cmd+Shift+U`) and select "Markdown Preview Pro" from the dropdown.

### Webview DevTools

In the Extension Development Host window:

1. Open Command Palette (`Cmd+Shift+P`)
2. Run **Developer: Open Webview Developer Tools**
3. Use the browser DevTools to inspect the preview panel

### Common Issues

- **Changes not appearing**: Make sure `npm run watch` is running
- **Webview blank**: Check the DevTools console for errors
- **Mermaid not rendering**: Mermaid fences render client-side through pele, which webpack copies from `node_modules/pele/dist/pele.global.js` to `dist/webview/vendor/pele.min.js`; check the webview console and that `window.pele` is defined

## Adding a New Feature

1. Determine if the feature belongs in `src/` (extension host) or `webview/` (browser)
2. Add any new message types to `src/types/messages.ts` and `webview/types/`
3. Register message handlers in the appropriate process
4. Update configuration in `package.json` if adding a new setting
5. Test with the Extension Development Host
