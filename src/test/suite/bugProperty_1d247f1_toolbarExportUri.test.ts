import * as assert from 'assert';
import fc from 'fast-check';
import * as vscode from 'vscode';
import { routeWebviewMessage, PreviewMessageContext } from '../../messageRouter';
import { ScrollSync } from '../../scrollSync';
import { PreviewConfig, WebviewMessage } from '../../types/messages';

// Property test for 1d247f1 ("fix(export): pass document URI when exporting
// from preview toolbar"): with the webview focused there is no active text
// editor, so an export command without the document URI did nothing.
// Property: a toolbar export message dispatches exactly one export command
// carrying the preview's document URI.

function stubContext(uri: vscode.Uri, calls: unknown[][]): PreviewMessageContext {
  return {
    config: {} as PreviewConfig,
    scrollSync: {} as ScrollSync,
    activeDocument: { uri } as vscode.TextDocument,
    checkboxToggleInProgress: false,
    updatePreview: () => undefined,
    toggleCheckbox: async () => true,
    openExternal: () => undefined,
    executeCommand: (command: string, ...args: unknown[]) => {
      calls.push([command, ...args]);
    },
  };
}

suite('property: toolbar export passes the document URI (1d247f1)', () => {
  test('export messages dispatch one command with the active document URI', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('exportToPdf' as const, 'exportToHtml' as const),
        fc.array(fc.stringMatching(/^[a-z0-9]{1,8}$/), { minLength: 1, maxLength: 4 }),
        (type, segs) => {
          const uri = vscode.Uri.file('/' + segs.join('/') + '.md');
          const calls: unknown[][] = [];
          routeWebviewMessage(
            { type } as Extract<WebviewMessage, { type: typeof type }>,
            stubContext(uri, calls)
          );
          assert.deepStrictEqual(calls, [['markdownPreviewPro.' + type, uri]]);
        }
      ),
      { seed: 0x1d247f1, numRuns: 100 }
    );
  });
});
