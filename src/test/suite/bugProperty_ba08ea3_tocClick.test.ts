import * as assert from 'assert';
import fc from 'fast-check';
import * as fs from 'fs';
import * as path from 'path';
import * as esbuild from 'esbuild';
import { JSDOM } from 'jsdom';

// Property test for ba08ea3 ("fix(webview): navigate TOC clicks through
// scrollToLine", issue #6): a TOC click called heading.scrollIntoView, which
// raced the scroll sync and landed on the document header. Property: for any
// set of source-mapped headings, clicking any TOC entry scrolls through
// scrollToLine (one window.scrollTo) and never through scrollIntoView.

const repoRoot = path.resolve(__dirname, '..', '..', '..');

interface TocModule {
  initToc(): void;
  refreshToc(): void;
}

function loadToc(dom: JSDOM): TocModule {
  const win = dom.window as unknown as Record<string, unknown>;
  const cache = new Map<string, { exports: Record<string, unknown> }>();
  const load = (absNoExt: string): Record<string, unknown> => {
    const abs = absNoExt.endsWith('.ts') ? absNoExt : absNoExt + '.ts';
    const cached = cache.get(abs);
    if (cached) {
      return cached.exports;
    }
    const { code } = esbuild.transformSync(fs.readFileSync(abs, 'utf8'), {
      loader: 'ts',
      format: 'cjs',
      target: 'es2020',
    });
    const module = { exports: {} as Record<string, unknown> };
    cache.set(abs, module);
    const fn = new Function(
      'module',
      'exports',
      'require',
      'document',
      'window',
      'setTimeout',
      'clearTimeout',
      'IntersectionObserver',
      code
    );
    fn(
      module,
      module.exports,
      (spec: string) => load(path.resolve(path.dirname(abs), spec)),
      dom.window.document,
      dom.window,
      win.setTimeout,
      win.clearTimeout,
      class {
        observe(): void {}
        unobserve(): void {}
        disconnect(): void {}
      }
    );
    return module.exports;
  };
  return load(path.join(repoRoot, 'webview', 'toc')) as unknown as TocModule;
}

suite('property: TOC clicks navigate through scrollToLine (ba08ea3)', () => {
  test('every TOC entry scrolls the window, never scrollIntoView', () => {
    fc.assert(
      fc.property(
        fc.array(fc.tuple(fc.integer({ min: 1, max: 6 }), fc.nat(500)), {
          minLength: 1,
          maxLength: 6,
        }),
        fc.nat(),
        (headings, pick) => {
          const sorted = [...headings].sort((a, b) => a[1] - b[1]);
          const body = sorted
            .map(
              ([level, line], i) =>
                '<h' +
                level +
                ' class="code-line" data-line="' +
                line +
                '">H' +
                i +
                '</h' +
                level +
                '>'
            )
            .join('');
          const dom = new JSDOM(
            '<!doctype html><html><body><div id="preview-content">' + body + '</div></body></html>'
          );
          let scrolls = 0;
          let intoView = 0;
          Object.defineProperty(dom.window, 'scrollTo', {
            value: () => scrolls++,
            configurable: true,
          });
          dom.window.HTMLElement.prototype.scrollIntoView = () => {
            intoView++;
          };
          const toc = loadToc(dom);
          toc.initToc();
          toc.refreshToc();
          const links = dom.window.document.querySelectorAll('.toc-sidebar a');
          assert.strictEqual(links.length, sorted.length);
          (links[pick % links.length] as unknown as { click(): void }).click();
          assert.strictEqual(intoView, 0, 'scrollIntoView must not be used');
          assert.strictEqual(scrolls, 1, 'scrollToLine must scroll the window once');
        }
      ),
      { seed: 0xba08ea3, numRuns: 50 }
    );
  });
});
