import * as vscode from "vscode";
import { findQuotedSpan, nextQuote, retargetQuotes, wrapWithQuotes } from "../util/core";
import { getActiveEditor } from "../util/editor";

export async function toggleQuotes(): Promise<void> {
  const editor = getActiveEditor();
  if (!editor) {
    return;
  }
  const doc = editor.document;

  await editor.edit((edit) => {
    for (const sel of editor.selections) {
      if (!sel.isEmpty) {
        const range = new vscode.Range(sel.start, sel.end);
        const text = doc.getText(range);
        const open = text[0];
        const next = nextQuote(open);
        if (next && text[text.length - 1] === open) {
          edit.replace(range, retargetQuotes(text, open, next));
        } else {
          edit.replace(range, wrapWithQuotes(text, '"'));
        }
        continue;
      }

      if (sel.active.line !== sel.anchor.line) {
        continue;
      }

      const line = doc.lineAt(sel.active.line).text;
      const span = findQuotedSpan(line, sel.active.character);
      if (!span) {
        continue;
      }
      const next = nextQuote(span.quote);
      if (!next) {
        continue;
      }
      const range = new vscode.Range(sel.active.line, span.start, sel.active.line, span.end);
      edit.replace(range, retargetQuotes(doc.getText(range), span.quote, next));
    }
  });
}
