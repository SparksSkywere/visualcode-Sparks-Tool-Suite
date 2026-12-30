import * as vscode from "vscode";
import { parseJsonOrJsonc, sortDeep } from "../util/core";
import { applyEol, eolFor, getActiveEditor, indentFor, selectionOrDocument } from "../util/editor";

export async function sortJson(): Promise<void> {
  const editor = getActiveEditor();
  if (!editor) {
    return;
  }

  const range = selectionOrDocument(editor);
  const source = editor.document.getText(range);
  if (!source.trim()) {
    vscode.window.showInformationMessage("Sparks: nothing to sort.");
    return;
  }

  try {
    const parsed = parseJsonOrJsonc(source);
    const indent = indentFor(editor);
    let output = JSON.stringify(sortDeep(parsed.value), null, indent as number | string);
    if (source.endsWith("\n") || source.endsWith("\r\n")) {
      output += "\n";
    }
    output = applyEol(output, eolFor(editor.document));
    await editor.edit((edit) => edit.replace(range, output));
    if (parsed.usedJsonc) {
      vscode.window.showInformationMessage("Sparks: sorted JSONC and rewrote it as plain JSON.");
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    vscode.window.showErrorMessage("Sparks: not valid JSON, nothing changed. " + message);
  }
}
