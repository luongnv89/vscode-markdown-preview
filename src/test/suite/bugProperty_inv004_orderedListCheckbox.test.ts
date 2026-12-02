import * as assert from 'assert';
import fc from 'fast-check';
import * as vscode from 'vscode';
import { toggleCheckbox } from '../../checkboxHandler';
import { createMarkdownIt } from '../../markdownCore';

// Property test for INV-004 (issue #163): the renderer draws task checkboxes
// for ordered-list items ('1. [ ] a', '2) [ ] a'), but the host toggle regex
// only accepted '-', '*' and '+' bullets, so clicking one silently did
// nothing. Property: every checkbox the renderer draws can be toggled, and
// toggling the checkbox on line i flips only line i's box.

const CONFIG = {
  typographer: false,
  lineBreaks: false,
  enableMermaid: true,
  enableExcalidraw: true,
  enableCheckboxes: true,
  enableKatex: true,
};

const word = fc.stringMatching(/^[a-z]{1,8}$/);
const marker = fc.constantFrom('-', '*', '+', '1.', '2)', '10.', '7)', '123456789.');
const item = fc.tuple(marker, fc.boolean(), word);

function checkboxes(html: string): { line: number; checked: boolean }[] {
  return [...html.matchAll(/<input type="checkbox" data-line="(\d+)"( checked)?>/g)].map((m) => ({
    line: Number(m[1]),
    checked: m[2] !== undefined,
  }));
}

suite('property: every rendered task checkbox toggles its own line (INV-004)', () => {
  test('toggling checkbox i flips only line i', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.array(item, { minLength: 1, maxLength: 5 }),
        fc.nat(),
        async (items, pick) => {
          // Blank lines between items: an ordered item that does not start at 1
          // cannot interrupt a paragraph, so without them it would be a lazy
          // continuation line rather than a new list.
          const lines = items.flatMap(([m, checked, text], i) => [
            ...(i > 0 ? [''] : []),
            m + ' [' + (checked ? 'x' : ' ') + '] ' + text,
          ]);
          const boxes = checkboxes(createMarkdownIt(CONFIG).render(lines.join('\n')));
          assert.deepStrictEqual(
            boxes.map((b) => b.line),
            items.map((_, i) => 2 * i)
          );
          const target = boxes[pick % boxes.length];
          const doc = await vscode.workspace.openTextDocument({
            language: 'markdown',
            content: lines.join('\n'),
          });
          assert.strictEqual(await toggleCheckbox(doc, target.line, !target.checked), true);
          const [m, , text] = items[target.line / 2];
          const expected = lines.slice();
          expected[target.line] = m + ' [' + (target.checked ? ' ' : 'x') + '] ' + text;
          assert.deepStrictEqual(doc.getText().split('\n'), expected);
        }
      ),
      { seed: 0x163004, numRuns: 50 }
    );
  });

  test('original report: "2) [ ] a" renders a checkbox that toggles', async () => {
    const doc = await vscode.workspace.openTextDocument({
      language: 'markdown',
      content: '2) [ ] a',
    });
    assert.deepStrictEqual(checkboxes(createMarkdownIt(CONFIG).render(doc.getText())), [
      { line: 0, checked: false },
    ]);
    assert.strictEqual(await toggleCheckbox(doc, 0, true), true);
    assert.strictEqual(doc.lineAt(0).text, '2) [x] a');
  });
});
