import * as assert from 'assert';
import fc from 'fast-check';
import * as path from 'path';
import * as vscode from 'vscode';
import { resolveImageUri } from '../../utils/uri';

// Property test for 4172730 ("Fix local image rendering in preview"):
// absolute and file: image paths were joined onto the document directory.
// Property (export mode, no webview): an absolute path resolves to itself, a
// file: URI to its own fsPath, and only a relative path is joined onto the
// document's directory.

const DOC = vscode.Uri.file('/d/x.md');
const segments = fc.array(fc.stringMatching(/^[a-z0-9]{1,8}$/), { minLength: 1, maxLength: 4 });

suite('property: image path resolution keeps absolute paths absolute (4172730)', () => {
  test('absolute, file: and relative srcs resolve per their kind', () => {
    fc.assert(
      fc.property(segments, (segs) => {
        const rel = segs.join('/') + '.png';
        const abs = '/' + rel;
        assert.strictEqual(resolveImageUri(abs, DOC), vscode.Uri.file(abs).fsPath);
        assert.strictEqual(
          resolveImageUri('file://' + abs, DOC),
          vscode.Uri.parse('file://' + abs).fsPath
        );
        assert.strictEqual(resolveImageUri(rel, DOC), path.join('/d', rel));
      }),
      { seed: 0x4172730, numRuns: 100 }
    );
  });

  test('original report: /abs/x.png is not re-rooted under the document directory', () => {
    assert.strictEqual(resolveImageUri('/abs/x.png', DOC), vscode.Uri.file('/abs/x.png').fsPath);
  });
});
