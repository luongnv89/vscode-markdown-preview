import * as assert from 'assert';
import fc from 'fast-check';
import * as path from 'path';
import * as vscode from 'vscode';
import { StandaloneHtmlBuilder } from '../../export/standaloneHtmlBuilder';

// Property test for INV-016 (issue #163): the export embed regex captured the
// last 'src=' in a tag — data-src's value when it came after src — while
// the rewrite replaced the real src, so src received the wrong file's bytes.
// Property: whatever lookalike attributes (data-src, data-x-src) surround
// it, the tag's own src is the one read and rewritten, and the lookalikes
// are left as written.

const DIR = path.resolve('/tmp/mpp-datasrc');
const name = fc.stringMatching(/^[a-z]{1,6}$/).map((s) => s + '.png');
const lookalike = fc.tuple(fc.constantFrom('data-src', 'data-x-src'), name);

function newBuilder(): {
  embedImages(html: string, doc: vscode.Uri, roots: string[]): Promise<string>;
} {
  return new StandaloneHtmlBuilder(
    vscode.Uri.file('/ext'),
    () => undefined,
    async (p) => Buffer.from(p)
  ) as unknown as {
    embedImages(html: string, doc: vscode.Uri, roots: string[]): Promise<string>;
  };
}

function dataUri(file: string): string {
  return 'data:image/png;base64,' + Buffer.from(file).toString('base64');
}

suite('property: export rewrites the src it read, never data-src (INV-016)', () => {
  test("a tag's own src is embedded; lookalike attributes are untouched", async () => {
    await fc.assert(
      fc.asyncProperty(
        name,
        fc.array(lookalike, { maxLength: 2 }),
        fc.array(lookalike, { maxLength: 2 }),
        async (src, before, after) => {
          const attrs = (list: [string, string][]): string =>
            list.map(([attr, value]) => ' ' + attr + '="' + value + '"').join('');
          const tag = (value: string): string =>
            '<img' + attrs(before) + ' src="' + value + '"' + attrs(after) + '>';
          const out = await newBuilder().embedImages(
            tag(src),
            vscode.Uri.file(path.join(DIR, 'doc.md')),
            [DIR]
          );
          assert.strictEqual(out, tag(dataUri(path.join(DIR, src))));
        }
      ),
      { seed: 0x163016, numRuns: 100 }
    );
  });

  test('original report: src="a.png" data-src="b.png" embeds a.png', async () => {
    const out = await newBuilder().embedImages(
      '<img src="a.png" data-src="b.png">',
      vscode.Uri.file(path.join(DIR, 'doc.md')),
      [DIR]
    );
    assert.strictEqual(
      out,
      '<img src="' + dataUri(path.join(DIR, 'a.png')) + '" data-src="b.png">'
    );
  });
});
