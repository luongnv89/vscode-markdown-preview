import * as assert from 'assert';
import fc from 'fast-check';
import * as path from 'path';

// Property test for 5658f73 ("refactor(engine): extract shared markdown
// core", issue #54): the landing generator kept its own renderer, which drew
// excalidraw fences as plain code and gave mermaid blocks no data-source.
// Property: for any document, the landing renderer's output equals the shared
// core's output under the landing flags, so diagram fences become diagram
// blocks carrying their source.

const repoRoot = path.resolve(__dirname, '..', '..', '..');
const FENCE = String.fromCharCode(96).repeat(3);
const LANDING_CONFIG = {
  typographer: true,
  lineBreaks: false,
  enableMermaid: true,
  enableExcalidraw: true,
  enableCheckboxes: true,
  enableKatex: true,
};

type Renderer = { render: (s: string) => string };
const { createLandingRenderer } = require(
  path.join(repoRoot, 'scripts', 'generate-landing.cjs')
) as {
  createLandingRenderer: () => Renderer;
};
const { createMarkdownIt } = require(path.join(repoRoot, 'dist', 'markdownCore.js')) as {
  createMarkdownIt: (config: typeof LANDING_CONFIG) => Renderer;
};

const text = fc.stringMatching(/^[A-Za-z0-9 .,>-]{1,20}$/);
const block = fc.oneof(
  text,
  text.map((t) => '- [ ] ' + t),
  text.map((t) => '$' + t.replace(/\$/g, '') + '$'),
  fc
    .tuple(fc.constantFrom('mermaid', 'excalidraw', 'js', ''), text)
    .map(([lang, t]) => FENCE + lang + '\n' + t + '\n' + FENCE)
);

suite('property: landing renderer is the shared engine (5658f73)', () => {
  test('landing output equals shared-core output; diagram fences become blocks', () => {
    fc.assert(
      fc.property(fc.array(block, { minLength: 1, maxLength: 6 }), (blocks) => {
        const markdown = blocks.join('\n\n') + '\n';
        const landing = createLandingRenderer().render(markdown);
        assert.strictEqual(landing, createMarkdownIt(LANDING_CONFIG).render(markdown));
        const fences = blocks.filter((b) => b.startsWith(FENCE + 'excalidraw')).length;
        assert.strictEqual((landing.match(/class="excalidraw-block"/g) ?? []).length, fences);
        const mermaids = landing.match(/<div class="mermaid-block"[^>]*>/g) ?? [];
        for (const tag of mermaids) {
          assert.ok(tag.includes('data-source="'), 'mermaid block without data-source: ' + tag);
        }
      }),
      { seed: 0x5658f73, numRuns: 100 }
    );
  });
});
