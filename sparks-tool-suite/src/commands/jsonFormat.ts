import * as vscode from "vscode";
import { parseJsonOrJsonc } from "../util/core";
import { applyEol, eolFor, getActiveEditor, indentFor, selectionOrDocument } from "../util/editor";

async function rewriteJson(pretty: boolean): Promise<void> {
  const editor = getActiveEditor();
  if (!editor) {
    return;
  }
  const range = selectionOrDocument(editor);
  const source = editor.document.getText(range);
  try {
    const parsed = parseJsonOrJsonc(source);
    let output = pretty
      ? JSON.stringify(parsed.value, null, indentFor(editor) as number | string)
      : JSON.stringify(parsed.value);
    if (pretty && (source.endsWith("\n") || source.endsWith("\r\n"))) {
      output += "\n";
    }
    output = applyEol(output, eolFor(editor.document));
    await editor.edit((edit) => edit.replace(range, output));
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    vscode.window.showErrorMessage("Sparks: not valid JSON, nothing changed. " + message);
  }
}

export async function formatJson(): Promise<void> {
  await rewriteJson(true);
}

export async function minifyJson(): Promise<void> {
  await rewriteJson(false);
}
