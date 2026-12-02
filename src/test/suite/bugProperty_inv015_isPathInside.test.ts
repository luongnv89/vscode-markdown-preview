import * as assert from 'assert';
import fc from 'fast-check';
import * as path from 'path';
import { isPathInside } from '../../utils/uri';

// Property test for INV-015 (issue #163): isPathInside rejected any relative
// path starting with '..', so a child named '..a' or '...' counted as
// outside its own parent. Property: a child whose name merely begins with
// '..' is inside; '..' itself, '../x' and siblings are outside; the root is
// inside itself.

const seg = fc.stringMatching(/^[a-z0-9]{1,6}$/);
const dotted = fc.oneof(
  seg.map((s) => '..' + s),
  fc.constantFrom('...', '....', '..-', '...x')
);

suite("property: isPathInside admits children named '..x' (INV-015)", () => {
  test("'..'-prefixed children are inside; parents and siblings are not", () => {
    fc.assert(
      fc.property(
        fc.array(seg, { minLength: 1, maxLength: 3 }),
        dotted,
        fc.array(seg, { maxLength: 2 }),
        (rootSegs, child, rest) => {
          const root = path.resolve('/', ...rootSegs);
          assert.strictEqual(isPathInside(path.join(root, child, ...rest), root), true);
          assert.strictEqual(isPathInside(root, root), true);
          assert.strictEqual(isPathInside(path.dirname(root), root), false);
          assert.strictEqual(isPathInside(path.join(path.dirname(root), child), root), false);
          assert.strictEqual(isPathInside(root + '-x', root), false);
        }
      ),
      { seed: 0x163015, numRuns: 100 }
    );
  });

  test('original report: /a/..a is inside /a', () => {
    assert.strictEqual(isPathInside(path.resolve('/a/..a'), path.resolve('/a')), true);
  });
});
