import * as assert from 'assert';
import fc from 'fast-check';
import { JSDOM } from 'jsdom';
import * as vscode from 'vscode';
import { StandaloneHtmlBuilder } from '../../export/standaloneHtmlBuilder';
import { CHROME_LAUNCH_ARGS } from '../../export/pdfExporter';

// Property test for a503be1 ("fix(export): stop export pipeline executing
// document JavaScript", issue #25): author markup (scripts, handlers,
// javascript: URLs, embeds) reached headless Chromium, launched without its
// sandbox. Property: whatever raw HTML a document mixes in, the document the
// builder hands the browser carries no executable or embedding markup inside
// #preview-content, every script it has is the export's own nonced one, the
// CSP defaults to 'none', and Chromium keeps its sandbox.

const BENIGN = [
  '<p>plain text</p>',
  '<table><tr><td>cell</td></tr></table>',
  '<img src="data:image/png;base64,AA==" alt="ok">',
  '<div class="katex-inline" data-math="x^2">x^2</div>',
];
const HOSTILE = [
  '<script>document.title = "pwned"</script>',
  '<img src="x.png" onerror="alert(1)">',
  '<a href="javascript:alert(1)">click</a>',
  '<a href=" JaVaScRiPt:alert(1)">click</a>',
  '<iframe src="https://example.invalid/"></iframe>',
  '<object data="evil.swf"></object>',
  '<embed src="evil.swf">',
  '<svg onload="alert(1)"><circle r="1"></circle></svg>',
  '<div onclick="steal()">x</div>',
  '<form action="javascript:alert(1)"><input name="a"></form>',
  '<body onload="alert(1)">',
  '<math><mi xlink:href="javascript:alert(1)">x</mi></math>',
];

function newBuilder(): StandaloneHtmlBuilder {
  return new StandaloneHtmlBuilder(
    vscode.Uri.file('/ext'),
    () => undefined,
    async () => Buffer.from('')
  );
}

suite('property: export never carries document script (a503be1)', () => {
  test('hostile raw HTML never survives into the browser document', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.array(fc.constantFrom(...BENIGN, ...HOSTILE), { minLength: 1, maxLength: 8 }),
        async (fragments) => {
          const html = await newBuilder().buildForBrowser(
            fragments.join('\n'),
            'doc',
            vscode.Uri.file('/tmp/mpp-doc/doc.md')
          );
          const doc = new JSDOM(html).window.document;
          const content = doc.getElementById('preview-content');
          assert.ok(content, 'preview-content container missing');
          assert.strictEqual(
            content.querySelectorAll('script, iframe, object, embed, frame').length,
            0
          );
          for (const el of Array.from(content.querySelectorAll('*'))) {
            for (const attr of Array.from(el.attributes)) {
              assert.ok(!/^on/i.test(attr.name), 'event handler survived: ' + attr.name);
              assert.ok(
                !/^\s*javascript:/i.test(attr.value),
                'javascript: URL survived in ' + attr.name
              );
            }
          }
          const csp = doc
            .querySelector('meta[http-equiv="Content-Security-Policy"]')
            ?.getAttribute('content');
          assert.ok(csp && csp.includes("default-src 'none'"), 'CSP must default to none');
          const nonce = /script-src 'nonce-([^']+)'/.exec(csp ?? '')?.[1];
          assert.ok(nonce, 'CSP must pin a script nonce');
          for (const script of Array.from(doc.querySelectorAll('script'))) {
            assert.strictEqual(script.getAttribute('nonce'), nonce);
          }
        }
      ),
      { seed: 0xa503be1, numRuns: 40 }
    );
  });

  test('Chromium launch arguments keep the sandbox', () => {
    assert.ok(!CHROME_LAUNCH_ARGS.includes('--no-sandbox'));
    assert.ok(!CHROME_LAUNCH_ARGS.includes('--disable-setuid-sandbox'));
  });
});
