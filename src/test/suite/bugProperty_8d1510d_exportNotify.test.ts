import * as assert from 'assert';
import fc from 'fast-check';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import * as vscode from 'vscode';
import { ExportManager } from '../../export/exportManager';

// Property test for 8d1510d (v0.8.1): the "exported" notification was shown
// from inside the withProgress task, so the progress notification stayed up
// until the user dismissed the message. Property: the completion message is
// announced exactly once per successful export and never while the progress
// task is still running; a failed export announces nothing and reports one
// error instead.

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

suite('property: export completion is announced after progress ends (8d1510d)', () => {
  suiteSetup(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mpp-prop-'));
    const docPath = path.join(tmpDir, 'doc.md');
    fs.writeFileSync(docPath, '# Title\n\nSome *text*.\n');
    docUri = vscode.Uri.file(docPath);
  });

  suiteTeardown(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  test('success announces once outside progress; failure reports one error', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.constantFrom('html' as const, 'pdf' as const),
        fc.integer({ min: 0, max: 5 }),
        fc.boolean(),
        async (format, delayMs, fails) => {
          const stubs = stubWindow(false);
          try {
            const manager = newManager(vscode.Uri.file(path.join(tmpDir, 'out.' + format)));
            await manager.executeExport(docUri, format, async () => {
              await sleep(delayMs);
              if (fails) {
                throw new Error('injected export failure');
              }
            });
            if (fails) {
              assert.deepStrictEqual(stubs.infoCalls, []);
              assert.strictEqual(stubs.errorCalls.length, 1);
            } else {
              assert.deepStrictEqual(stubs.infoCalls, [false]);
              assert.deepStrictEqual(stubs.errorCalls, []);
            }
          } finally {
            stubs.restore();
          }
        }
      ),
      { seed: 0x8d1510d, numRuns: 20 }
    );
  });
});
