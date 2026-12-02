import * as assert from 'assert';
import fc from 'fast-check';
import { JSDOM } from 'jsdom';
import { createMarkdownIt } from '../../markdownCore';

// Property test for fdc5624 ("fix(theme): sync syntax highlighting and
// diagrams with preview theme toggle", issue #5): after a theme toggle a
// diagram re-rendered from an empty source because its <pre> was gone.
// The fix carries the fence source on the block as data-source. Property: for
// any fence body, the block's data-source attribute decodes to exactly the
// fence content.

const CONFIG = {
  typographer: false,
  lineBreaks: false,
  enableMermaid: true,
  enableExcalidraw: true,
  enableCheckboxes: true,
  enableKatex: true,
};

const FENCE = String.fromCharCode(96).repeat(3);
const line = fc.string({ maxLength: 30 }).filter((s) => !/[\x60~\r\0]/.test(s));

suite('property: diagram blocks carry their exact source (fdc5624)', () => {
  test('data-source decodes to the fence content for mermaid and excalidraw', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('mermaid', 'excalidraw'),
        fc.array(line, { minLength: 1, maxLength: 5 }),
        (lang, lines) => {
          const source = lines.join('\n');
          const html = createMarkdownIt(CONFIG).render(
            FENCE + lang + '\n' + source + '\n' + FENCE + '\n'
          );
          const block = new JSDOM(html).window.document.querySelector('.' + lang + '-block');
          assert.ok(block, 'no ' + lang + ' block in ' + html);
          assert.strictEqual(block.getAttribute('data-source'), source + '\n');
        }
      ),
      { seed: 0xfdc5624, numRuns: 100 }
    );
  });
});
