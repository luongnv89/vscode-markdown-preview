import * as assert from 'assert';
import fc from 'fast-check';
import * as vscode from 'vscode';
import { createMarkdownIt } from '../../markdownCore';
import { buildWebviewHtml } from '../../utils/webviewHtml';

// Property test for a6203ad ("fix(preview): honor enableMermaid/
// enableExcalidraw settings", issue #32): the two settings had no effect.
// Property: a diagram fence renders as a diagram placeholder exactly when its
// flag is on (a plain code block otherwise), and the preview document loads a
// diagram runtime only when its flag is on.

const FENCE = String.fromCharCode(96).repeat(3);
const body = fc
  .array(fc.stringMatching(/^[A-Za-z0-9 >-]{0,20}$/), { minLength: 1, maxLength: 4 })
  .map((ls) => ls.join('\n'));
const WEBVIEW = {
  cspSource: 'vscode-webview://test',
  asWebviewUri: (uri: vscode.Uri) => vscode.Uri.parse('vscode-webview://test' + uri.path),
};
const ABOUT = { version: '1', commit: 'c', publisher: 'p', repo: 'r' };

suite('property: diagram settings gate diagram rendering (a6203ad)', () => {
  test('fences become placeholders only when their flag is on', () => {
    fc.assert(
      fc.property(fc.boolean(), fc.boolean(), body, (mermaid, excalidraw, src) => {
        const md = createMarkdownIt({
          typographer: false,
          lineBreaks: false,
          enableMermaid: mermaid,
          enableExcalidraw: excalidraw,
          enableCheckboxes: true,
          enableKatex: true,
        });
        const m = md.render(FENCE + 'mermaid\n' + src + '\n' + FENCE + '\n');
        const e = md.render(FENCE + 'excalidraw\n' + src + '\n' + FENCE + '\n');
        assert.strictEqual(m.includes('class="mermaid-block"'), mermaid);
        assert.strictEqual(e.includes('class="excalidraw-block"'), excalidraw);
        if (!mermaid) {
          assert.ok(m.startsWith('<pre class="hljs code-block"><code>'), m);
        }
        if (!excalidraw) {
          assert.ok(e.startsWith('<pre class="hljs code-block"><code>'), e);
        }
      }),
      { seed: 0xa6203ad, numRuns: 100 }
    );
  });

  test('the preview document loads a diagram runtime only when enabled', () => {
    fc.assert(
      fc.property(fc.boolean(), fc.boolean(), (mermaid, excalidraw) => {
        const html = buildWebviewHtml(WEBVIEW, vscode.Uri.file('/ext'), ABOUT, false, {
          enableMermaid: mermaid,
          enableExcalidraw: excalidraw,
        });
        assert.strictEqual(/<script[^>]*src="[^"]*pele\.min\.js"/.test(html), mermaid);
        assert.strictEqual(
          /<script[^>]*src="[^"]*excalidraw-utils\.min\.js"/.test(html),
          excalidraw
        );
      }),
      { seed: 0xa6203ae, numRuns: 20 }
    );
  });
});
