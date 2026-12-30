import * as vscode from "vscode";
import { alignLines } from "../util/core";
import { getActiveEditor } from "../util/editor";

function lineRangeFor(editor: vscode.TextEditor, selection: vscode.Selection): { start: number; end: number } {
  if (selection.isEmpty) {
    let start = selection.active.line;
    let end = selection.active.line;
    while (start > 0 && editor.document.lineAt(start - 1).text.trim() !== "") {
      start--;
    }
    while (end < editor.document.lineCount - 1 && editor.document.lineAt(end + 1).text.trim() !== "") {
      end++;
    }
    return { start, end };
  }

  const start = selection.start.line;
  let end = selection.end.line;
  if (selection.end.character === 0 && end > start) {
    end--;
  }
  return { start, end };
}

export async function align(): Promise<void> {
  const editor = getActiveEditor();
  if (!editor) {
    return;
  }

  const tokens = vscode.workspace
    .getConfiguration("sparks")
    .get<string[]>("align.characters", ["=", ":", "=>", ","]);

  const blocks = editor.selections.map((selection) => lineRangeFor(editor, selection));

  await editor.edit((edit) => {
    for (const block of blocks) {
      const lines: string[] = [];
      for (let line = block.start; line <= block.end; line++) {
        lines.push(editor.document.lineAt(line).text);
      }
      const aligned = alignLines(lines, tokens);
      for (let i = 0; i < aligned.length; i++) {
        if (aligned[i] !== lines[i]) {
          const line = block.start + i;
          edit.replace(editor.document.lineAt(line).range, aligned[i]);
        }
      }
    }
  });
}
