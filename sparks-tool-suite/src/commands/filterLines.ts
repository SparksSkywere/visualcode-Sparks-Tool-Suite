import * as vscode from "vscode";
import { compileFilter, filterDocumentLines } from "../util/core";
import { getActiveEditor } from "../util/editor";

export async function filterLines(keepMatches: boolean): Promise<void> {
  const editor = getActiveEditor();
  if (!editor) {
    return;
  }

  const input = await vscode.window.showInputBox({
    title: keepMatches ? "Sparks: Keep Matching Lines" : "Sparks: Remove Matching Lines",
    prompt: "Regular expression. Optional /pattern/flags form is accepted.",
    ignoreFocusOut: true,
    validateInput: (value) => {
      if (!value.trim()) {
        return "Enter a regular expression.";
      }
      try {
        compileFilter(value);
        return undefined;
      } catch (error) {
        return error instanceof Error ? error.message : "Invalid regular expression.";
      }
    }
  });

  if (input === undefined) {
    return;
  }

  let regex: RegExp;
  try {
    regex = compileFilter(input);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    vscode.window.showErrorMessage("Sparks: invalid regular expression. " + message);
    return;
  }

  const source = editor.selection.isEmpty
    ? editor.document.getText()
    : editor.document.getText(editor.selection);
  const content = filterDocumentLines(source, regex, keepMatches);
  const doc = await vscode.workspace.openTextDocument({
    content,
    language: editor.document.languageId
  });
  await vscode.window.showTextDocument(doc, { preview: false });
}
