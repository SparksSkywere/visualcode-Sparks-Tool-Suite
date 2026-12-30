import * as vscode from "vscode";
import { compileFilter, findRegexMatches } from "../util/core";
import { getActiveEditor } from "../util/editor";

export async function regexPreview(): Promise<void> {
  const editor = getActiveEditor();
  if (!editor) {
    return;
  }

  const selected = editor.document.getText(editor.selection).trim();
  const input =
    selected ||
    (await vscode.window.showInputBox({
      title: "Sparks: Regex Preview",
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
    }));

  if (!input) {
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

  const hits = findRegexMatches(editor.document.getText(), regex);
  if (hits.length === 0) {
    vscode.window.showInformationMessage("Sparks: no matches in the current file.");
    return;
  }

  const picked = await vscode.window.showQuickPick(
    hits.map((hit) => ({
      label: `${hit.line}:${hit.column}`,
      description: hit.text,
      hit
    })),
    {
      title: `Sparks: ${hits.length} match${hits.length === 1 ? "" : "es"}`,
      matchOnDescription: true
    }
  );

  if (!picked) {
    return;
  }

  const position = new vscode.Position(picked.hit.line - 1, picked.hit.column - 1);
  const end = new vscode.Position(picked.hit.line - 1, picked.hit.column - 1 + picked.hit.text.length);
  editor.selection = new vscode.Selection(position, end);
  editor.revealRange(new vscode.Range(position, end), vscode.TextEditorRevealType.InCenter);
}
