import * as assert from 'assert';
import { spawnSync } from 'child_process';
import fc from 'fast-check';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';

// Property test for INV-019 (issue #163): install.sh required Node >= 18
// while package.json engines.node demands >= 24, so the installer accepted a
// Node it cannot build with. Property: the real check_node accepts a node
// exactly when its major version meets engines.node, and MIN_NODE_VERSION is
// that major.
//
// Safety: the installer is never run. Only the text before 'main() {' (the
// configuration and function definitions) is evaluated, with a stub node on
// PATH; the entry-point guard is exercised with main replaced by a stub.

const repoRoot = path.resolve(__dirname, '..', '..', '..');
const script = fs.readFileSync(path.join(repoRoot, 'install.sh'), 'utf8');
const mainStart = script.search(/^main\(\) \{$/m);
const definitions = script.slice(0, mainStart);
const mainEnd = script.indexOf('\n}\n', mainStart) + 3;
const entryPoint = script.slice(mainEnd);
const engines = (
  JSON.parse(fs.readFileSync(path.join(repoRoot, 'package.json'), 'utf8')) as {
    engines: { node: string };
  }
).engines.node;
const requiredMajor = Number(/(\d+)/.exec(engines)![1]);

function withTempDir<T>(fn: (dir: string) => T): T {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mpp-install-'));
  try {
    return fn(dir);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

function checkNode(version: string): number | null {
  return withTempDir((dir) => {
    const stub = path.join(dir, 'node');
    fs.writeFileSync(stub, '#!/bin/sh\necho v' + version + '\n', { mode: 0o755 });
    return spawnSync('bash', ['-c', definitions + '\ncheck_node'], {
      env: { ...process.env, PATH: dir + path.delimiter + (process.env.PATH ?? '') },
      encoding: 'utf8',
    }).status;
  });
}

const STUB_MAIN = 'set -euo pipefail\nmain() { echo MAIN_RAN; }\n';

suite('property: install.sh enforces engines.node (INV-019)', () => {
  test('MIN_NODE_VERSION is the engines.node major', () => {
    assert.strictEqual(/^MIN_NODE_VERSION=(\d+)\b/m.exec(script)?.[1], String(requiredMajor));
  });

  test('check_node accepts a node exactly when it meets engines.node', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 10, max: 40 }),
        fc.nat(30),
        fc.nat(9),
        (major, minor, patch) => {
          const status = checkNode(major + '.' + minor + '.' + patch);
          assert.strictEqual(status, major >= requiredMajor ? 0 : 1, 'v' + major);
        }
      ),
      { seed: 0x163019, numRuns: 25 }
    );
  });

  test('the entry point runs main when piped to bash, not when sourced', () => {
    const piped = spawnSync('bash', [], { input: STUB_MAIN + entryPoint, encoding: 'utf8' });
    assert.strictEqual(piped.status, 0, piped.stderr);
    assert.ok(piped.stdout.includes('MAIN_RAN'), piped.stdout);
    withTempDir((dir) => {
      const file = path.join(dir, 'entry.sh');
      fs.writeFileSync(file, STUB_MAIN + entryPoint);
      const sourced = spawnSync('bash', ['-c', 'source "$1"; echo SOURCED', 'bash', file], {
        encoding: 'utf8',
      });
      assert.strictEqual(sourced.status, 0, sourced.stderr);
      assert.ok(!sourced.stdout.includes('MAIN_RAN'), sourced.stdout);
      assert.ok(sourced.stdout.includes('SOURCED'), sourced.stdout);
    });
  });

  test('original report: a stub node v20.11.0 is refused', () => {
    assert.strictEqual(checkNode('20.11.0'), 1);
  });
});
