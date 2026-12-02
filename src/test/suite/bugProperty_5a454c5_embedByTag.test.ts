import * as assert from 'assert';
import fc from 'fast-check';
import * as path from 'path';
import * as vscode from 'vscode';
import { StandaloneHtmlBuilder } from '../../export/standaloneHtmlBuilder';

// Property test for 5a454c5 ("fix(export): replace image src by matched tag,
// not first occurrence", issue #30): the embed step replaced the first textual
// occurrence of each src anywhere in the document — prose or another
// attribute — instead of the tag's own src. Property: every image tag's src
// becomes the data URI of exactly its own file, and every byte outside those
// src attributes is unchanged.

const DIR = '/tmp/mpp-embed';
const SRCS = ['a.png', 'b.png', 'img/c.png'];
type Piece = { kind: 'prose'; src: string } | { kind: 'tag'; src: string; altIsSrc: boolean };
const piece: fc.Arbitrary<Piece> = fc.oneof(
  fc.record({ kind: fc.constant('prose' as const), src: fc.constantFrom(...SRCS) }),
  fc.record({
    kind: fc.constant('tag' as const),
    src: fc.constantFrom(...SRCS),
    altIsSrc: fc.boolean(),
  })
);

function dataUri(src: string): string {
  return 'data:image/png;base64,' + Buffer.from(path.resolve(DIR, src)).toString('base64');
}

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

suite('property: image embedding rewrites each tag, nothing else (5a454c5)', () => {
  test('every tag gets its own data URI; prose and alt text are untouched', async () => {
    await fc.assert(
      fc.asyncProperty(fc.array(piece, { minLength: 1, maxLength: 8 }), async (pieces) => {
        const render = (embed: boolean): string =>
          pieces
            .map((p) =>
              p.kind === 'prose'
                ? '<p>see ' + p.src + '</p>'
                : '<img alt="' +
                  (p.altIsSrc ? p.src : 'pic') +
                  '" src="' +
                  (embed ? dataUri(p.src) : p.src) +
                  '">'
            )
            .join('\n');
        const out = await newBuilder().embedImages(
          render(false),
          vscode.Uri.file(path.join(DIR, 'doc.md')),
          [DIR]
        );
        assert.strictEqual(out, render(true));
      }),
      { seed: 0x5a454c5, numRuns: 100 }
    );
  });

  test('original report: prose mention before two identical tags', async () => {
    const html = '<p>see a.png</p><img src="a.png"><img src="a.png">';
    const out = await newBuilder().embedImages(html, vscode.Uri.file(path.join(DIR, 'doc.md')), [
      DIR,
    ]);
    const uri = dataUri('a.png');
    assert.strictEqual(out, '<p>see a.png</p><img src="' + uri + '"><img src="' + uri + '">');
  });
});
