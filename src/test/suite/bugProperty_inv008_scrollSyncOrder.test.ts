import * as assert from 'assert';
import fc from 'fast-check';
import * as fs from 'fs';
import * as path from 'path';
import * as esbuild from 'esbuild';
import { JSDOM } from 'jsdom';

// Property test for INV-008 (issue #163): raw HTML can carry its own
// data-line, so .code-line elements are not always in source-line order
// (a raw '<p class="code-line" data-line="3">' before '# H0' on line 2
// renders [3, 2]). scrollToLine assumed non-decreasing lines and stopped at
// the first larger one, so it scrolled nowhere or to the wrong anchor.
// Property: with one out-of-order anchor anywhere in the document, scrolling
// to any in-order anchor's line lands on that anchor, and an already ordered
// document (repeated lines included) scrolls exactly as before.

const repoRoot = path.resolve(__dirname, '..', '..', '..');
const SOURCE = path.join(repoRoot, 'webview', 'scrollSync.ts');
let compiled: string | undefined;

interface ScrollSyncModule {
  refreshScrollAnchors(container?: HTMLElement | null): void;
  scrollToLine(line: number): void;
}

interface Harness {
  sync: ScrollSyncModule;
  scrolls: number[];
  body: HTMLElement;
}

// One fresh webview per case: scrollSync keeps its anchor cache in module
// state, so each document gets its own module instance.
function load(anchors: { line: string; top: number }[]): Harness {
  const dom = new JSDOM('<!DOCTYPE html><body></body>');
  const doc = dom.window.document;
  for (const anchor of anchors) {
    const el = doc.createElement('p');
    el.className = 'code-line';
    el.setAttribute('data-line', anchor.line);
    el.getBoundingClientRect = () => ({ top: anchor.top }) as DOMRect;
    doc.body.appendChild(el);
  }
  const scrolls: number[] = [];
  const win = dom.window as unknown as Record<string, unknown>;
  win.scrollTo = (options: { top: number }) => {
    scrolls.push(options.top);
  };
  compiled ??= esbuild.transformSync(fs.readFileSync(SOURCE, 'utf8'), {
    loader: 'ts',
    format: 'cjs',
    target: 'es2020',
  }).code;
  const module = { exports: {} as Record<string, unknown> };
  new Function('module', 'exports', 'document', 'window', 'setTimeout', 'clearTimeout', compiled)(
    module,
    module.exports,
    doc,
    dom.window,
    win.setTimeout,
    win.clearTimeout
  );
  return { sync: module.exports as unknown as ScrollSyncModule, scrolls, body: doc.body };
}

// window.scrollY is 0 and scrollToLine leaves a 20px margin above the anchor.
const landing = (top: number): number => Math.max(0, top - 20);

suite('property: scroll sync survives out-of-order data-line anchors (INV-008)', () => {
  test('one out-of-order anchor never misplaces the in-order anchors', () => {
    fc.assert(
      fc.property(
        fc.uniqueArray(fc.nat(200), { minLength: 2, maxLength: 8 }),
        fc.nat(),
        fc.integer({ min: 1, max: 1000 }),
        (raw, at, excess) => {
          const lines = [...raw].sort((a, b) => a - b);
          const insertAt = at % lines.length;
          const anchors = lines.map((line) => ({ line: String(line), top: 0 }));
          anchors.splice(insertAt, 0, { line: String(lines[lines.length - 1] + excess), top: 0 });
          anchors.forEach((a, i) => (a.top = 100 + 50 * i));
          const h = load(anchors);
          h.sync.refreshScrollAnchors(h.body);
          for (const line of lines) {
            h.sync.scrollToLine(line);
          }
          const expected = lines.map((line) =>
            landing(anchors.find((a) => a.line === String(line))!.top)
          );
          assert.deepStrictEqual(h.scrolls, expected);
        }
      ),
      { seed: 0x163008, numRuns: 100 }
    );
  });

  test('an ordered document keeps every anchor, repeated lines included', () => {
    const h = load([
      { line: '0', top: 100 },
      { line: '0', top: 110 },
      { line: '1', top: 200 },
      { line: '1', top: 210 },
    ]);
    h.sync.refreshScrollAnchors(h.body);
    h.sync.scrollToLine(0);
    h.sync.scrollToLine(1);
    assert.deepStrictEqual(h.scrolls, [landing(110), landing(210)]);
  });

  test('an anchor whose data-line is not a number is ignored', () => {
    const h = load([
      { line: '0', top: 100 },
      { line: 'abc', top: 150 },
      { line: '2', top: 200 },
    ]);
    h.sync.scrollToLine(2);
    assert.deepStrictEqual(h.scrolls, [landing(200)]);
  });

  test('original report: raw data-line 3 before # H0 on line 2 lands on H0', () => {
    const h = load([
      { line: '3', top: 100 },
      { line: '2', top: 200 },
    ]);
    h.sync.scrollToLine(2);
    assert.deepStrictEqual(h.scrolls, [landing(200)]);
  });
});
