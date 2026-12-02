import * as assert from 'assert';
import fc from 'fast-check';
import { createMarkdownIt } from '../../markdownCore';

// Property test for 7fc5aa6 ("Fix checkbox toggle not syncing to source
// markdown file"): every task checkbox carried data-line="0", so toggling one
// edited the wrong source line. Property: each checkbox's data-line is the
// 0-based source line of its own task item, shifted by env.lineOffset.

const CONFIG = {
  typographer: false,
  lineBreaks: false,
  enableMermaid: true,
  enableExcalidraw: true,
  enableCheckboxes: true,
  enableKatex: true,
};

const word = fc.stringMatching(/^[a-z]{1,8}$/);
const paragraph = fc.record({
  kind: fc.constant('para' as const),
  lines: fc.array(
    fc.array(word, { minLength: 1, maxLength: 4 }).map((ws) => ws.join(' ')),
    { minLength: 1, maxLength: 3 }
  ),
});
const taskList = fc.record({
  kind: fc.constant('tasks' as const),
  items: fc.array(fc.tuple(fc.boolean(), word), { minLength: 1, maxLength: 4 }),
});

function checkboxLines(html: string): number[] {
  return [...html.matchAll(/<input type="checkbox" data-line="(\d+)"/g)].map((m) => Number(m[1]));
}

suite('property: checkbox data-line is its task item source line (7fc5aa6)', () => {
  test('every checkbox carries its own item line plus the line offset', () => {
    fc.assert(
      fc.property(
        fc.array(fc.oneof(paragraph, taskList), { minLength: 1, maxLength: 6 }),
        fc.nat(20),
        (segments, offset) => {
          const lines: string[] = [];
          const expected: number[] = [];
          for (const segment of segments) {
            if (lines.length > 0) {
              lines.push('');
            }
            if (segment.kind === 'para') {
              lines.push(...segment.lines);
            } else {
              for (const [checked, text] of segment.items) {
                expected.push(lines.length + offset);
                lines.push('- [' + (checked ? 'x' : ' ') + '] ' + text);
              }
            }
          }
          const html = createMarkdownIt(CONFIG).render(lines.join('\n'), { lineOffset: offset });
          assert.deepStrictEqual(checkboxLines(html), expected);
        }
      ),
      { seed: 0x7fc5aa6, numRuns: 100 }
    );
  });

  test('original report: two tasks after a heading sit on lines 2 and 3', () => {
    const html = createMarkdownIt(CONFIG).render('# T\n\n- [ ] a\n- [x] b');
    assert.deepStrictEqual(checkboxLines(html), [2, 3]);
  });
});
