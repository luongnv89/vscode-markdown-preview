import * as assert from 'assert';
import fc from 'fast-check';
import * as path from 'path';
import * as vscode from 'vscode';
import { StandaloneHtmlBuilder } from '../../export/standaloneHtmlBuilder';

// Property test for INV-006 (issue #163): the export embed regex captured the
// src value with ([^"']+), so a path holding the other quote character
// (/x/Bob's notes/a.png inside double quotes) never matched and the image
// was left unembedded. Property: an image whose src contains the quote
// character that does not delimit it is embedded from exactly that path.

const ROOT = path.resolve('/tmp/mpp-quotes');
const segment = fc.stringMatching(/^[a-z ]{1,6}$/);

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

suite('property: export embeds image paths holding quote characters (INV-006)', () => {
  test('a src holding the other quote character is embedded from its own path', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.array(fc.tuple(segment, segment), { minLength: 1, maxLength: 3 }),
        fc.boolean(),
        async (dirs, doubleQuoted) => {
          const inner = doubleQuoted ? "'" : '"';
          const quote = doubleQuoted ? '"' : "'";
          const file = path.join(ROOT, ...dirs.map(([a, b]) => a + inner + b), 'a.png');
          const tag = (src: string): string => '<img alt="pic" src=' + quote + src + quote + '>';
          const out = await newBuilder().embedImages(
            '<p>x</p>' + tag(file),
            vscode.Uri.file(path.join(ROOT, 'doc.md')),
            [ROOT]
          );
          assert.strictEqual(out, '<p>x</p>' + tag(dataUri(file)));
        }
      ),
      { seed: 0x163006, numRuns: 100 }
    );
  });

  test("original report: /x/Bob's notes/a.png is embedded", async () => {
    const dir = path.resolve("/x/Bob's notes");
    const file = path.join(dir, 'a.png');
    const out = await newBuilder().embedImages(
      '<img src="' + file + '">',
      vscode.Uri.file(path.join(dir, 'doc.md')),
      [dir]
    );
    assert.strictEqual(out, '<img src="' + dataUri(file) + '">');
  });
});
