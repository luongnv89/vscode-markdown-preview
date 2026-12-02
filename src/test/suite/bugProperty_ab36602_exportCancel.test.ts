import * as assert from 'assert';
import fc from 'fast-check';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import * as vscode from 'vscode';
import { ExportManager } from '../../export/exportManager';

// Property test for ab36602 ("fix(export): confirm output path and allow
// cancellation", issue #31): export silently overwrote the output and could
// not be cancelled. Property: a dismissed save dialog does no work at all,
// and a cancelled export never writes, never announces completion and never
// shows an error; only an uncancelled export runs to its announcement.

interface Stubs {
  infoCalls: boolean[];
  errorCalls: string[];
  restore(): void;
  inProgress(): boolean;
}

// Stubs the vscode.window surface executeExport touches. withProgress runs the
// task inline with a controllable token; cancelBeforeTask fires the token's
// cancellation listeners before the task starts.
function stubWindow(cancelBeforeTask: boolean): Stubs & { cancel(): void } {
  const win = vscode.window as unknown as Record<string, unknown>;
  const saved = {
    withProgress: win.withProgress,
    showInformationMessage: win.showInformationMessage,
    showErrorMessage: win.showErrorMessage,
  };
  let running = false;
  const listeners: Array<() => void> = [];
  const token = {
    isCancellationRequested: false,
    onCancellationRequested: (cb: () => void) => {
      listeners.push(cb);
      return { dispose: () => undefined };
    },
  };
  const cancel = (): void => {
    token.isCancellationRequested = true;
    listeners.forEach((cb) => cb());
  };
  const stubs = {
    infoCalls: [] as boolean[],
    errorCalls: [] as string[],
    inProgress: () => running,
    cancel,
    restore: () => {
      Object.assign(win, saved);
    },
  };
  win.withProgress = async (
    _options: unknown,
    task: (progress: { report(v: unknown): void }, t: typeof token) => Promise<unknown>
  ) => {
    running = true;
    try {
      const pending = task({ report: () => undefined }, token);
      if (cancelBeforeTask) {
        cancel();
      }
      return await pending;
    } finally {
      running = false;
    }
  };
  win.showInformationMessage = async () => {
    stubs.infoCalls.push(running);
    return undefined;
  };
  win.showErrorMessage = async (message: string) => {
    stubs.errorCalls.push(message);
    return undefined;
  };
  return stubs;
}

type ExportFn = (
  html: string,
  outputPath: string,
  token: vscode.CancellationToken
) => Promise<void>;
interface ExportInternals {
  executeExport(uri: vscode.Uri, format: 'html' | 'pdf', fn: ExportFn): Promise<void>;
  resolveOutputUri(
    document: vscode.TextDocument,
    format: 'html' | 'pdf'
  ): Promise<vscode.Uri | undefined>;
}

let tmpDir = '';
let docUri: vscode.Uri;

function newManager(outputUri: vscode.Uri | undefined): ExportInternals {
  const ext = vscode.extensions.getExtension('luongnv89.markdown-preview-pro');
  assert.ok(ext, 'extension under test must be installed');
  const manager = new ExportManager(ext.extensionUri) as unknown as ExportInternals;
  manager.resolveOutputUri = async () => outputUri;
  return manager;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

suite('property: a declined or cancelled export does nothing visible (ab36602)', () => {
  suiteSetup(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mpp-prop-'));
    const docPath = path.join(tmpDir, 'doc.md');
    fs.writeFileSync(docPath, '# Title\n\nSome *text*.\n');
    docUri = vscode.Uri.file(docPath);
  });

  suiteTeardown(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  test('dialog dismissal and cancellation suppress writing and messages', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.constantFrom('html' as const, 'pdf' as const),
        fc.boolean(),
        fc.constantFrom('none' as const, 'beforeRender' as const, 'inExport' as const),
        fc.boolean(),
        async (format, dialogDismissed, cancelAt, exportThrows) => {
          const stubs = stubWindow(cancelAt === 'beforeRender');
          try {
            const output = dialogDismissed
              ? undefined
              : vscode.Uri.file(path.join(tmpDir, 'out.' + format));
            const manager = newManager(output);
            let exportRan = false;
            await manager.executeExport(docUri, format, async () => {
              exportRan = true;
              if (cancelAt === 'inExport') {
                stubs.cancel();
              }
              if (exportThrows) {
                throw new Error('injected export failure');
              }
            });
            if (dialogDismissed) {
              assert.strictEqual(exportRan, false, 'nothing may run after the dialog is dismissed');
              assert.deepStrictEqual(stubs.infoCalls, []);
              assert.deepStrictEqual(stubs.errorCalls, []);
            } else if (cancelAt === 'beforeRender') {
              assert.strictEqual(exportRan, false, 'a cancelled export must not write');
              assert.deepStrictEqual(stubs.infoCalls, []);
              assert.deepStrictEqual(stubs.errorCalls, []);
            } else if (cancelAt === 'inExport') {
              assert.deepStrictEqual(stubs.infoCalls, []);
              assert.deepStrictEqual(stubs.errorCalls, []);
            } else if (exportThrows) {
              assert.deepStrictEqual(stubs.infoCalls, []);
              assert.strictEqual(stubs.errorCalls.length, 1);
            } else {
              assert.strictEqual(stubs.infoCalls.length, 1);
              assert.deepStrictEqual(stubs.errorCalls, []);
            }
          } finally {
            stubs.restore();
          }
        }
      ),
      { seed: 0xab36602, numRuns: 40 }
    );
  });
});
