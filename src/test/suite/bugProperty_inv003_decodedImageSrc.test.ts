import * as assert from 'assert';
import fc from 'fast-check';
import * as path from 'path';
import * as vscode from 'vscode';
import { StandaloneHtmlBuilder } from '../../export/standaloneHtmlBuilder';
import { MarkdownEngine } from '../../markdownEngine';
import { createMarkdownIt } from '../../markdownCore';
import { PreviewConfig } from '../../types/messages';

// Property test for INV-003 (issue #163): the image rule handed
// resolveImageSrc markdown-it's percent-encoded src, so '![](<a a.png>)'
// resolved the file 'a%20a.png'. Property: a local src reaches the resolver
// decoded exactly once, as written; URL srcs (http, data) are untouched;
// without a resolver hook the encoded form stays in the output; and a src that decodes to a path outside the export roots is
// refused rather than embedded.

const CONFIG = {
  typographer: false,
  lineBreaks: false,
  enableMermaid: true,
  enableExcalidraw: true,
  enableCheckboxes: true,
  enableKatex: true,
};

const ENGINE_CONFIG: PreviewConfig = {
  scrollSync: true,
  enableMermaid: true,
  enableKatex: true,
  enableCheckboxes: true,
  enableExcalidraw: true,
  lineBreaks: false,
  typographer: false,
  showFrontmatter: 'card',
  allowRemoteImages: false,
};

// Path characters an author can write inside <...>: spaces, quotes, '#',
// '&' and non-ASCII. '%' is left out: in a link destination it starts a
// percent-escape, covered by the "exactly once" test below.
const nameChar = fc.constantFrom(...'ab z9 _-.#&"\'éü日本'.split(''));
const fileName = fc
  .array(nameChar, { minLength: 1, maxLength: 10 })
  .map((cs) => cs.join('').trim())
  .filter((s) => s.length > 0 && !s.startsWith('.'));

function resolvedSrcs(markdown: string): string[] {
  const seen: string[] = [];
  createMarkdownIt(CONFIG, {
    resolveImageSrc: (src) => {
      seen.push(src);
      return src;
    },
  }).render(markdown);
  return seen;
}

function unescapeAttr(value: string): string {
  return value
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

suite('property: local image srcs reach the resolver decoded (INV-003)', () => {
  test('the resolver receives the src as written, for images and excalidraw files', () => {
    fc.assert(
      fc.property(
        fileName,
        fc.constantFrom('.png', '.excalidraw', '.excalidraw.svg'),
        (name, ext) => {
          const src = 'dir/' + name + ext;
          assert.deepStrictEqual(resolvedSrcs('![alt](<' + src + '>)'), [src]);
        }
      ),
      { seed: 0x163003, numRuns: 100 }
    );
  });

  test('a resolved excalidraw src is attribute-escaped in the output', () => {
    fc.assert(
      fc.property(fileName, (name) => {
        const html = createMarkdownIt(CONFIG, {
          resolveImageSrc: (src) => '/d/' + src,
        }).render('![x](<' + name + '.excalidraw>)');
        const m = html.match(/<img src="([^"]*)" alt="x" class="excalidraw-diagram">/);
        assert.ok(m, html);
        assert.strictEqual(unescapeAttr(m[1]), '/d/' + name + '.excalidraw');
      }),
      { seed: 0x163003, numRuns: 100 }
    );
  });

  test('percent-escapes decode exactly once', () => {
    assert.deepStrictEqual(resolvedSrcs('![](a%252e.png)'), ['a%2e.png']);
    assert.deepStrictEqual(resolvedSrcs('![](a%20b.png)'), ['a b.png']);
  });

  test('http and data srcs reach the resolver untouched', () => {
    for (const src of [
      'https://e.com/a%20b.png',
      'http://e.com/a%2520.png',
      'data:image/png;base64,QQ==',
    ]) {
      assert.deepStrictEqual(resolvedSrcs('![](' + src + ')'), [src]);
    }
  });

  test('without a resolver hook the encoded src stays in the output', () => {
    const html = createMarkdownIt(CONFIG).render('![](<a a.png>)');
    assert.ok(html.includes('src="a%20a.png"'), html);
  });

  test('an encoded ../ that escapes the export roots is refused', async () => {
    const docDir = path.resolve('/d/a/b/c');
    const docUri = vscode.Uri.file(path.join(docDir, 'doc.md'));
    const engine = new MarkdownEngine(ENGINE_CONFIG);
    engine.setExportContext(docUri);
    await fc.assert(
      fc.asyncProperty(
        fc.array(fc.constantFrom('%2e%2e/', '%2E%2E/', '..%2f', '%2e%2e%2F', '..%2F'), {
          minLength: 1,
          maxLength: 3,
        }),
        async (ups) => {
          const read: string[] = [];
          const warnings: string[] = [];
          const builder = new StandaloneHtmlBuilder(
            vscode.Uri.file('/ext'),
            (message) => {
              warnings.push(message);
            },
            async (p) => {
              read.push(p);
              return Buffer.from(p);
            }
          ) as unknown as {
            embedImages(html: string, doc: vscode.Uri, roots: string[]): Promise<string>;
          };
          const { html } = engine.render('![](' + ups.join('') + 'secret.png)');
          const target = path.resolve(docDir, '../'.repeat(ups.length) + 'secret.png');
          assert.ok(html.includes('src="' + target + '"'), html);
          const out = await builder.embedImages(html, docUri, [docDir]);
          assert.ok(!out.includes('data:'), out);
          assert.deepStrictEqual(read, []);
          assert.strictEqual(warnings.length, 1);
        }
      ),
      { seed: 0x163003, numRuns: 50 }
    );
  });

  test('original report: <a a.png> resolves as "a a.png"', () => {
    assert.deepStrictEqual(resolvedSrcs('![](<a a.png>)'), ['a a.png']);
  });
});
