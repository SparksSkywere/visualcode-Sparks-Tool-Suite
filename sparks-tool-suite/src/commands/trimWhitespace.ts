import * as vscode from "vscode";
import { trimTrailingWhitespace as trimText } from "../util/core";
import { documentRange, getActiveEditor } from "../util/editor";

export async function trimTrailingWhitespace(): Promise<void> {
  const editor = getActiveEditor();
  if (!editor) {
    return;
  }

  const original = editor.document.getText();
  const trimmed = trimText(original);
  if (trimmed === original) {
    vscode.window.setStatusBarMessage("Sparks: no trailing whitespace found", 2500);
    return;
  }

  await editor.edit((edit) => edit.replace(documentRange(editor.document), trimmed));
}
