#!/usr/bin/env node
/**
 * Docs-consistency checks (run: `npm run check:docs`).
 *
 * 1. Every message type in the ExtensionMessage and WebviewMessage unions of
 *    `src/types/messages.ts` is named in `docs/API.md` — the protocol doc can
 *    never silently drift behind the typed protocol again.
 * 2. `RELEASE_NOTES.md`, when present, has a heading naming the version in
 *    `package.json`. An absent file passes: release notes are generated from
 *    the changelog at release time instead of being kept by hand.
 * 3. Every file tracked under `src/` and `webview/` is named inside a table
 *    row of its own file-inventory table in `docs/ARCHITECTURE.md` — the
 *    extension-host table for `src/`, the webview table for `webview/` —
 *    so the architecture doc can never silently drift behind the tree (issue
 *    #79).
 * 4. The installed Prettier leaves both dollar-sign markdown probes
 *    byte-for-byte unchanged: single-dollar inline KaTeX math (rewritten by
 *    Prettier 3.9.x, issue #160) and ordinary shell-dollar text across code
 *    spans (upstream prettier/prettier#20135). Prettier is pinned to 3.8.5
 *    because it is the newest version passing both probes — see
 *    docs/DEVELOPMENT.md for the upgrade conditions.
 */

const fs = require('fs');
const path = require('path');
const { execSync, execFileSync } = require('child_process');

const root = path.join(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

const failures = [];

// --- 1. Every union message type appears in docs/API.md ------------------

const messagesSrc = read('src/types/messages.ts');
const apiDoc = read('docs/API.md');

// Union members: `export type WebviewMessage = A | B | C;`
const unionMembers = [];
for (const match of messagesSrc.matchAll(/export\s+type\s+(\w*Message)\s*=\s*([^;]+);/gs)) {
  const union = match[1];
  for (const member of match[2].split('|')) {
    const name = member.trim();
    if (name) {
      unionMembers.push({ union, member: name });
    }
  }
}

// Each member interface declares its discriminant: `type: '<literal>'`.
const messageTypes = [];
for (const { union, member } of unionMembers) {
  const memberRe = new RegExp(`interface\\s+${member}\\s*\\{[^}]*?type:\\s*'([^']+)'`, 's');
  const m = messagesSrc.match(memberRe);
  if (!m) {
    failures.push(`${union} member ${member}: no 'type' literal found in src/types/messages.ts`);
    continue;
  }
  messageTypes.push({ union, member, literal: m[1] });
}

for (const { union, member, literal } of messageTypes) {
  if (!apiDoc.includes(literal)) {
    failures.push(`docs/API.md does not document '${literal}' (${union} member ${member})`);
  }
}

// --- 2. RELEASE_NOTES.md names the package.json version -----------------

const notesPath = path.join(root, 'RELEASE_NOTES.md');
if (fs.existsSync(notesPath)) {
  const version = JSON.parse(read('package.json')).version;
  const heading = fs
    .readFileSync(notesPath, 'utf8')
    .split('\n')
    .find((line) => line.startsWith('#'));
  if (!heading) {
    failures.push('RELEASE_NOTES.md has no heading');
  } else if (!heading.includes(version)) {
    failures.push(`RELEASE_NOTES.md heading does not name version ${version}: "${heading.trim()}"`);
  }
}

// --- 3. Every src/ and webview/ file appears in docs/ARCHITECTURE.md ------

const archDoc = read('docs/ARCHITECTURE.md');
const archLines = archDoc.split('\n');
const hostHeading = archLines.findIndex((line) => /^##\s+Extension Host/.test(line));
const webviewHeading = archLines.findIndex((line) => /^##\s+Webview/.test(line));
const nextHeading = archLines.findIndex((line, i) => i > webviewHeading && /^##\s/.test(line));
const hostSection =
  hostHeading === -1
    ? []
    : archLines.slice(hostHeading, webviewHeading === -1 ? archLines.length : webviewHeading);
const webviewSection =
  webviewHeading === -1
    ? []
    : archLines.slice(webviewHeading, nextHeading === -1 ? archLines.length : nextHeading);

const trackedFiles = execSync("git ls-files 'src/*' 'webview/*'", {
  cwd: root,
  encoding: 'utf8',
})
  .split('\n')
  .filter(Boolean);

for (const file of trackedFiles) {
  const section = file.startsWith('src/') ? hostSection : webviewSection;
  const inTable = section.some((line) => line.includes('|') && line.includes(file));
  if (!inTable) {
    failures.push(`docs/ARCHITECTURE.md file tables omit ${file}`);
  }
}

// --- 4. Installed Prettier preserves dollar-sign markdown byte-for-byte ---

// Runs the locally installed Prettier CLI through stdin, exactly as
// `npm run format` invokes it (the repo `.prettierrc` is picked up from the
// cwd), so a version bump that reintroduces either rewriting failure breaks
// this check in CI before it can reformat the docs.
const prettierBin = path.join(root, 'node_modules', 'prettier', 'bin', 'prettier.cjs');
const formatMarkdown = (input) =>
  execFileSync(process.execPath, [prettierBin, '--stdin-filepath', 'probe.md'], {
    cwd: root,
    encoding: 'utf8',
    input,
  });

const dollarProbes = [
  {
    name: 'inline KaTeX math (issue #160)',
    input: '$\\alpha^*$ and $\\beta^*$\n\n**$\\hat{x}_i$ and $\\hat{y}_j$**\n',
  },
  {
    name: 'ordinary shell-dollar text (prettier/prettier#20135)',
    input:
      '**Uses $FOO** from `a.sh` and `b.sh`, plus `$BAR` from `c.sh`, ' +
      'before anything else runs here.\n',
  },
];

for (const probe of dollarProbes) {
  let output;
  try {
    output = formatMarkdown(probe.input);
  } catch (error) {
    failures.push(`prettier probe for ${probe.name} failed to run: ${error.message}`);
    continue;
  }
  if (output !== probe.input) {
    failures.push(
      `installed prettier rewrites ${probe.name} — output must equal input byte-for-byte\n` +
        `    input:  ${JSON.stringify(probe.input)}\n` +
        `    output: ${JSON.stringify(output)}`
    );
  }
}

// --- Report --------------------------------------------------------------

if (failures.length > 0) {
  console.error('check-docs: FAILED');
  for (const failure of failures) {
    console.error(`  - ${failure}`);
  }
  process.exit(1);
}

console.log(`check-docs: OK — ${messageTypes.length} message types documented in docs/API.md`);
