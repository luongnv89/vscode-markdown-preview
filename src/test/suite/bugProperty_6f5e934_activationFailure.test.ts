import * as assert from 'assert';
import fc from 'fast-check';
import * as vscode from 'vscode';
import { activate } from '../../extension';

// Property test for 6f5e934 ("fix(extension): surface activation failure
// instead of swallowing", issue #33): an error thrown during activation was
// only logged. Property: for any error raised while registering commands,
// activate() re-throws that same error object and shows exactly one error
// notification that names the failure.

suite('property: activation failures surface and propagate (6f5e934)', () => {
  test('any registration error is re-thrown and shown once', () => {
    const ext = vscode.extensions.getExtension('luongnv89.markdown-preview-pro');
    assert.ok(ext, 'extension under test must be installed');
    fc.assert(
      fc.property(fc.string({ minLength: 1 }), (message) => {
        const commands = vscode.commands as unknown as Record<string, unknown>;
        const win = vscode.window as unknown as Record<string, unknown>;
        const savedRegister = commands.registerCommand;
        const savedError = win.showErrorMessage;
        const injected = new Error(message);
        const shown: string[] = [];
        commands.registerCommand = () => {
          throw injected;
        };
        win.showErrorMessage = async (m: string) => {
          shown.push(m);
          return undefined;
        };
        const context = {
          subscriptions: [] as vscode.Disposable[],
          extensionUri: ext.extensionUri,
        } as unknown as vscode.ExtensionContext;
        try {
          let thrown: unknown;
          try {
            activate(context);
          } catch (err) {
            thrown = err;
          }
          assert.strictEqual(thrown, injected, 'activate() must re-throw the same error');
          assert.strictEqual(shown.length, 1);
          assert.ok(shown[0].includes(message), 'the notification must name the failure');
        } finally {
          commands.registerCommand = savedRegister;
          win.showErrorMessage = savedError;
          for (const d of context.subscriptions) {
            d.dispose();
          }
        }
      }),
      { seed: 0x6f5e934, numRuns: 25 }
    );
  });
});
