import * as assert from 'assert';
import fc from 'fast-check';
import { MarkdownEngine } from '../../markdownEngine';
import { PreviewConfig } from '../../types/messages';

// Property test for 0433177 ("fix(engine): apply frontmatter line offset in
// the token pass", issue #34): the offset was added by a regex over the whole
// rendered HTML, which also renumbered literal data-line text the author
// wrote. Property: literal data-line attributes in raw HTML survive
// unchanged, and every rendered block's data-line is its line in the full
// document, frontmatter included.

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

suite('property: frontmatter offset only shifts real block lines (0433177)', () => {
  test('literal data-line survives, paragraphs carry full-document lines', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 6 }),
        fc.nat(999),
        fc.integer({ min: 1, max: 4 }),
        (keys, literal, paragraphs) => {
          const lines = ['---'];
          for (let i = 0; i < keys; i++) {
            lines.push('k' + i + ': v' + i);
          }
          lines.push('---');
          lines.push('<div data-line="' + literal + '">raw</div>');
          const expected: number[] = [];
          for (let i = 0; i < paragraphs; i++) {
            lines.push('');
            expected.push(lines.length);
            lines.push('para' + i);
          }
          const { html } = new MarkdownEngine(ENGINE_CONFIG).render(lines.join('\n'));
          assert.ok(
            html.includes('<div data-line="' + literal + '">raw</div>'),
            'literal data-line was rewritten: ' + html
          );
          const actual = [...html.matchAll(/<p data-line="(\d+)" class="code-line">para/g)].map(
            (m) => Number(m[1])
          );
          assert.deepStrictEqual(actual, expected);
        }
      ),
      { seed: 0x0433177, numRuns: 100 }
    );
  });

  test('original report: data-line="12" after a one-key frontmatter stays 12', () => {
    const { html } = new MarkdownEngine(ENGINE_CONFIG).render(
      '---\ntitle: t\n---\n<div data-line="12">x</div>'
    );
    assert.ok(html.includes('<div data-line="12">x</div>'), html);
  });
});
