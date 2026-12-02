import * as assert from 'assert';
import fc from 'fast-check';
import { MarkdownEngine } from '../../markdownEngine';
import { PreviewConfig } from '../../types/messages';
import { parseFrontmatter } from '../../utils/frontmatter';

// Property test for INV-001 (issue #163): the closing frontmatter fence was
// not anchored to the end of its line, so '---x' or '----' closed the block
// and linesConsumed counted a line the body still started on. Property: the
// body is exactly the content from line linesConsumed onward, a block is
// detected only when the closer is '---' (optionally followed by spaces or
// tabs), and rendered paragraphs carry their full-document line.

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

const VALID_CLOSERS = ['---', '--- ', '---\t'];
const INVALID_CLOSERS = ['---x', '----', '---  y', '--- -'];
const word = fc.stringMatching(/^[a-z]{1,8}$/);

suite('property: frontmatter closer must be a whole --- line (INV-001)', () => {
  test('body starts exactly linesConsumed lines in', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 5 }),
        fc.constantFrom(...VALID_CLOSERS, ...INVALID_CLOSERS),
        fc.array(fc.oneof(word, fc.constant('')), { maxLength: 4 }),
        (keys, closer, bodyLines) => {
          const lines = ['---'];
          const expected: Record<string, string> = {};
          for (let i = 0; i < keys; i++) {
            lines.push('k' + i + ': v' + i);
            expected['k' + i] = 'v' + i;
          }
          lines.push(closer, ...bodyLines);
          const result = parseFrontmatter(lines.join('\n'));
          assert.strictEqual(result.body, lines.slice(result.linesConsumed).join('\n'));
          if (VALID_CLOSERS.includes(closer)) {
            assert.deepStrictEqual(result.frontmatter, expected);
            assert.strictEqual(result.linesConsumed, keys + 2);
          } else {
            assert.strictEqual(result.frontmatter, null);
            assert.strictEqual(result.linesConsumed, 0);
          }
        }
      ),
      { seed: 0x163001, numRuns: 100 }
    );
  });

  test('rendered paragraphs carry their full-document line', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 4 }),
        fc.constantFrom(...VALID_CLOSERS, ...INVALID_CLOSERS),
        fc.integer({ min: 1, max: 3 }),
        (keys, closer, paragraphs) => {
          const lines = ['---'];
          for (let i = 0; i < keys; i++) {
            lines.push('k' + i + ': v' + i);
          }
          lines.push(closer);
          const expected: number[] = [];
          for (let i = 0; i < paragraphs; i++) {
            lines.push('');
            expected.push(lines.length);
            lines.push('para' + i);
          }
          const { html } = new MarkdownEngine(ENGINE_CONFIG).render(lines.join('\n'));
          const actual = [...html.matchAll(/<p data-line="(\d+)" class="code-line">para/g)].map(
            (m) => Number(m[1])
          );
          assert.deepStrictEqual(actual, expected);
        }
      ),
      { seed: 0x163001, numRuns: 50 }
    );
  });

  test('original report: a ---x closer does not consume the body line', () => {
    const result = parseFrontmatter('---\na: 1\n---x\na');
    assert.strictEqual(result.frontmatter, null);
    assert.strictEqual(result.linesConsumed, 0);
    assert.strictEqual(result.body, '---\na: 1\n---x\na');
  });
});
