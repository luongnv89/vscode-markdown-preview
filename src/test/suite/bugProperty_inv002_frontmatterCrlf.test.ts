import * as assert from 'assert';
import fc from 'fast-check';
import { MarkdownEngine } from '../../markdownEngine';
import { PreviewConfig } from '../../types/messages';
import { parseFrontmatter } from '../../utils/frontmatter';

// Property test for INV-002 (issue #163): the frontmatter regex required bare
// \n line endings, so a CRLF document showed its YAML block as body text.
// Property: a document parses the same with CRLF as with LF endings — same
// frontmatter, same linesConsumed, the same body in its own endings — and
// renders to the same HTML.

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

const word = fc.stringMatching(/^[a-z]{1,8}$/);

suite('property: CRLF frontmatter parses like LF frontmatter (INV-002)', () => {
  test('CRLF and LF documents give the same frontmatter, offset and render', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 5 }),
        fc.array(fc.oneof(word, fc.constant('')), { maxLength: 4 }),
        (keys, bodyLines) => {
          const lines = ['---'];
          const expected: Record<string, string> = {};
          for (let i = 0; i < keys; i++) {
            lines.push('k' + i + ': v' + i);
            expected['k' + i] = 'v' + i;
          }
          lines.push('---', ...bodyLines);
          const crlf = parseFrontmatter(lines.join('\r\n'));
          assert.deepStrictEqual(crlf.frontmatter, expected);
          assert.strictEqual(crlf.linesConsumed, keys + 2);
          assert.strictEqual(crlf.body, lines.slice(keys + 2).join('\r\n'));

          const engine = new MarkdownEngine(ENGINE_CONFIG);
          assert.strictEqual(
            engine.render(lines.join('\r\n')).html,
            engine.render(lines.join('\n')).html
          );
        }
      ),
      { seed: 0x163002, numRuns: 100 }
    );
  });

  test('original report: CRLF frontmatter is detected', () => {
    const result = parseFrontmatter('---\r\na: 1\r\n---\r\nbody');
    assert.deepStrictEqual(result.frontmatter, { a: 1 });
    assert.strictEqual(result.linesConsumed, 3);
    assert.strictEqual(result.body, 'body');
  });
});
