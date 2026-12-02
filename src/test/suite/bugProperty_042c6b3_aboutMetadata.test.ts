import * as assert from 'assert';
import fc from 'fast-check';
import { JSDOM } from 'jsdom';
import * as vscode from 'vscode';
import { buildWebviewHtml, WebviewResourceSource } from '../../utils/webviewHtml';

// Property test for 042c6b3 ("fix(security): harden preview webview CSP ...
// About metadata", issue #29): About metadata was interpolated into <body
// data-*> attributes unescaped, so a hostile value could open new markup, and
// the CSP allowed 'unsafe-eval'. Property: any metadata string round-trips
// exactly through its data-* attribute, the body carries exactly the eight
// expected attributes, script-src never allows 'unsafe-eval', and img-src
// admits https: only with the opt-in.

const WEBVIEW: WebviewResourceSource = {
  cspSource: 'vscode-webview://test',
  asWebviewUri: (uri: vscode.Uri) => vscode.Uri.parse('vscode-webview://test' + uri.path),
};
const PAYLOADS = ['"><img src=x onerror=alert(1)>', "'><script>alert(1)</script>", '&amp;&lt;', ''];
const value = fc.oneof(fc.string(), fc.constantFrom(...PAYLOADS));

suite('property: About metadata round-trips through body attributes (042c6b3)', () => {
  test('metadata is escaped, CSP has no unsafe-eval', () => {
    fc.assert(
      fc.property(
        value,
        value,
        value,
        value,
        fc.boolean(),
        (version, commit, publisher, repo, remote) => {
          const html = buildWebviewHtml(
            WEBVIEW,
            vscode.Uri.file('/ext'),
            { version, commit, publisher, repo },
            remote
          );
          const body = new JSDOM(html).window.document.body;
          assert.strictEqual(body.getAttribute('data-version'), version);
          assert.strictEqual(body.getAttribute('data-commit'), commit);
          assert.strictEqual(body.getAttribute('data-publisher'), publisher);
          assert.strictEqual(body.getAttribute('data-repo'), repo);
          assert.strictEqual(body.attributes.length, 8);
          assert.strictEqual(body.querySelectorAll('img[onerror]').length, 0);
          const csp = /content="(default-src[^"]*)"/.exec(html)?.[1] ?? '';
          assert.ok(csp.includes('script-src'), 'CSP must set script-src');
          assert.ok(!csp.includes('unsafe-eval'), 'CSP must not allow unsafe-eval');
          const imgSrc = /img-src[^;]*/.exec(csp)?.[0] ?? '';
          assert.strictEqual(imgSrc.includes('https:'), remote);
        }
      ),
      { seed: 0x042c6b3, numRuns: 100 }
    );
  });
});
