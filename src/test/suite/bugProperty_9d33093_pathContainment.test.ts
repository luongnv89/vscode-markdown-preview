import * as assert from 'assert';
import fc from 'fast-check';
import * as path from 'path';
import * as vscode from 'vscode';
import { StandaloneHtmlBuilder } from '../../export/standaloneHtmlBuilder';
import { computeLocalResourceRoots, isPathInside } from '../../utils/uri';

// Property test for 9d33093 ("fix(security): harden path containment and
// resource roots", issues #27/#28): containment was a startsWith prefix test,
// so a sibling such as /home/u/notes-private counted as inside /home/u/notes,
// and the webview was granted the filesystem root. Property: a sibling that
// merely shares the root's name prefix is never inside it, a real descendant
// always is, the resource roots never include "/", and export refuses (and
// warns about) a sibling-prefix image without reading it.

// Segment names never start with "." — see the invariants section of the run
// report for the separate "..name" child case.
const seg = fc.stringMatching(/^[A-Za-z0-9_-]{1,8}$/);
const segs = fc.array(seg, { minLength: 0, maxLength: 3 });

suite('property: path containment rejects sibling-prefix escapes (9d33093)', () => {
  test('siblings sharing a name prefix are outside, descendants inside', () => {
    fc.assert(
      fc.property(seg, seg, segs, (base, suffix, rest) => {
        const root = path.join('/home/u', base);
        assert.strictEqual(isPathInside(path.join(root + suffix, ...rest), root), false);
        assert.strictEqual(isPathInside(path.join(root, ...rest), root), true);
      }),
      { seed: 0x9d33093, numRuns: 100 }
    );
  });

  // Documented roots (uri.ts): the extension's webview bundle, every workspace
  // folder and the document's parent directory — never an added filesystem
  // root. "/" can appear only as the parent of a document stored at "/".
  test('webview resource roots are exactly bundle, folders and document directory', () => {
    fc.assert(
      fc.property(segs, fc.array(segs, { maxLength: 3 }), seg, (docDir, folders, name) => {
        const folderUris = folders.map((f) => vscode.Uri.file(path.join('/w', ...f)));
        const docPath = path.join('/', ...docDir, name + '.md');
        const roots = computeLocalResourceRoots(
          vscode.Uri.file('/ext'),
          folderUris,
          vscode.Uri.file(docPath)
        ).map((u) => u.fsPath);
        assert.deepStrictEqual(roots, [
          path.join('/ext', 'dist', 'webview'),
          ...folderUris.map((u) => u.fsPath),
          path.dirname(docPath),
        ]);
        if (docDir.length > 0) {
          assert.ok(!roots.includes('/'), 'filesystem root granted: ' + roots.join(', '));
        }
      }),
      { seed: 0x9d33094, numRuns: 100 }
    );
  });

  test('export refuses a sibling-prefix image and warns', async () => {
    await fc.assert(
      fc.asyncProperty(seg, seg, async (base, suffix) => {
        const root = path.join('/home/u', base);
        const reads: string[] = [];
        const warnings: string[] = [];
        const builder = new StandaloneHtmlBuilder(
          vscode.Uri.file('/ext'),
          (m) => warnings.push(m),
          async (p) => {
            reads.push(p);
            return Buffer.from('img');
          }
        ) as unknown as {
          embedImages(html: string, doc: vscode.Uri, roots: string[]): Promise<string>;
        };
        const tag = '<img src="../' + base + suffix + '/x.png">';
        const out = await builder.embedImages(tag, vscode.Uri.file(path.join(root, 'a.md')), [
          root,
        ]);
        assert.strictEqual(out, tag);
        assert.deepStrictEqual(reads, []);
        assert.strictEqual(warnings.length, 1);
      }),
      { seed: 0x9d33095, numRuns: 50 }
    );
  });

  test('original report: notes-private is not inside notes', () => {
    assert.strictEqual(isPathInside('/home/u/notes-private/x.png', '/home/u/notes'), false);
  });
});
