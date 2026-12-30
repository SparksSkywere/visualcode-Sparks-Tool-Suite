import * as vscode from "vscode";

export function getActiveEditor(): vscode.TextEditor | undefined {
  const editor = vscode.window.activeTextEditor;
  if (!editor) {
    vscode.window.showInformationMessage("Sparks: open a file first.");
    return undefined;
  }
  return editor;
}

export function documentRange(document: vscode.TextDocument): vscode.Range {
  const lastLine = document.lineAt(document.lineCount - 1);
  return new vscode.Range(new vscode.Position(0, 0), lastLine.range.end);
}

export function selectionOrDocument(editor: vscode.TextEditor): vscode.Range {
  if (editor.selection.isEmpty) {
    return documentRange(editor.document);
  }
  return new vscode.Range(editor.selection.start, editor.selection.end);
}

export function indentFor(editor: vscode.TextEditor): string | number {
  return editor.options.insertSpaces ? Number(editor.options.tabSize) || 2 : "\t";
}

export function eolFor(document: vscode.TextDocument): string {
  return document.eol === vscode.EndOfLine.CRLF ? "\r\n" : "\n";
}

export function applyEol(text: string, eol: string): string {
  return eol === "\n" ? text.replace(/\r\n/g, "\n") : text.replace(/\r?\n/g, "\r\n");
}
