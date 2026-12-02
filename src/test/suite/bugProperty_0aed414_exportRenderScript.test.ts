import * as assert from 'assert';
import fc from 'fast-check';
import { JSDOM } from 'jsdom';
import * as vscode from 'vscode';
import { StandaloneHtmlBuilder } from '../../export/standaloneHtmlBuilder';

// Property test for 0aed414 ("refactor(mermaid): render Mermaid diagrams with
// pele", issue #156): before it, the export render script set
// window.__exportRenderComplete only on the success path and wrote the
// diagram error message into innerHTML. Property: whatever message a diagram
// renderer throws, the script still signals completion, and the message
// appears only as text — no element is ever parsed from it.

const MERMAID =
  '<div class="mermaid-block" data-processed="false"><pre class="mermaid">graph TD</pre></div>';
const message = fc.oneof(
  fc.string({ minLength: 1 }),
  fc.constantFrom('<img src=x onerror=alert(1)>', '<b>bold</b>', '</pre><script>x()</script>')
);

async function exportDocument(): Promise<string> {
  const builder = new StandaloneHtmlBuilder(
    vscode.Uri.file('/ext'),
    () => undefined,
    async () => Buffer.from('')
  );
  return builder.buildForBrowser(MERMAID, 'doc', vscode.Uri.file('/tmp/mpp-doc/doc.md'));
}

function renderScript(html: string): string {
  const scripts = [...html.matchAll(/<script nonce="[^"]*">([\s\S]*?)<\/script>/g)].map(
    (m) => m[1]
  );
  const script = scripts.find((s) => s.includes('__exportRenderComplete'));
  assert.ok(script, 'export render script not found');
  return script;
}

suite('property: export render script survives renderer errors (0aed414)', () => {
  test('completion is signalled and the error stays text', async () => {
    const script = renderScript(await exportDocument());
    const content = (await exportDocument()).match(
      /<div id="preview-content">([\s\S]*?)<\/div>\s*<script/
    )?.[1];
    assert.ok(content, 'preview content not found');
    await fc.assert(
      fc.asyncProperty(message, async (m) => {
        const dom = new JSDOM(
          '<!doctype html><html><body><div id="preview-content">' +
            content +
            '</div></body></html>',
          {
            runScripts: 'outside-only',
          }
        );
        const win = dom.window as unknown as Record<string, unknown> & {
          eval(code: string): unknown;
        };
        const fail = (): never => {
          throw new Error(m);
        };
        win.pele = { render: fail };
        win.mermaid = {
          initialize: () => undefined,
          render: async () => fail(),
          run: async () => fail(),
        };
        win.eval(script);
        for (let i = 0; i < 50 && win.__exportRenderComplete !== true; i++) {
          await new Promise((resolve) => setTimeout(resolve, 2));
        }
        assert.strictEqual(win.__exportRenderComplete, true, 'completion flag never set');
        const block = dom.window.document.querySelector('.mermaid-block');
        assert.ok(block, 'mermaid block missing');
        assert.strictEqual(
          block.querySelectorAll('img, script, b').length,
          0,
          'markup parsed from message'
        );
        assert.ok((block.textContent ?? '').includes(m), 'message not shown as text');
      }),
      { seed: 0x0aed414, numRuns: 30 }
    );
  });
});
