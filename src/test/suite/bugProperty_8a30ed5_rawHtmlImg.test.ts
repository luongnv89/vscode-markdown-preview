import * as assert from 'assert';
import fc from 'fast-check';
import * as path from 'path';
import * as vscode from 'vscode';
import { MarkdownEngine } from '../../markdownEngine';
import { PreviewConfig } from '../../types/messages';

// Property test for 8a30ed5 ("fix(engine): rewrite raw-HTML image src in html
// renderer rules", issue #35): the raw-HTML <img> rewrite missed tags whose
// quoted attributes contain '>' and could rewrite data-src instead of src.
// Property: in export mode, a raw-HTML image's src resolves against the
// document directory even when another quoted attribute contains '>', and a
// data-src attribute is never touched.

const ENGINE_CONFIG: PreviewConfig = {
  scrollSync: true,
  enableMermaid: true,
  enableKatex: true,
  enableCheckboxes: true,
  enableExcalidraw: true,
  lineBreaks: false,
  typographer: false,
  showFrontmatter: 'card',
  allowRemoteImages: false,
};

const word = fc.stringMatching(/^[a-z ]{0,6}$/);
const segs = fc.array(fc.stringMatching(/^[a-z0-9]{1,6}$/), { minLength: 1, maxLength: 3 });

function render(markdown: string): string {
  const engine = new MarkdownEngine(ENGINE_CONFIG);
  engine.setExportContext(vscode.Uri.file('/d/a.md'));
  return engine.render(markdown).html;
}

suite('property: raw-HTML image src rewriting reads quoted attributes (8a30ed5)', () => {
  test("src resolves past '>' in quoted attributes; data-src is untouched", () => {
    fc.assert(
      fc.property(
        word,
        word,
        segs,
        segs,
        fc.boolean(),
        (before, after, srcSegs, dataSegs, inline) => {
          const src = srcSegs.join('/') + '.png';
          const dataSrc = dataSegs.join('/') + '.jpg';
          const tag =
            '<img alt="' + before + '>' + after + '" data-src="' + dataSrc + '" src="' + src + '">';
          const html = render(inline ? 'text ' + tag + ' text' : tag);
          const expected =
            '<img alt="' +
            before +
            '>' +
            after +
            '" data-src="' +
            dataSrc +
            '" src="' +
            path.join('/d', src) +
            '">';
          assert.ok(html.includes(expected), 'expected ' + expected + ' in ' + html);
        }
      ),
      { seed: 0x8a30ed5, numRuns: 100 }
    );
  });

  test('original report: alt="1 > 0"', () => {
    const html = render('<img alt="1 > 0" src="p.png">');
    assert.ok(html.includes('src="' + path.join('/d', 'p.png') + '"'), html);
  });
});
