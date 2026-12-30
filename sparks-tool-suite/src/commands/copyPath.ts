import * as path from "path";
import * as vscode from "vscode";
import { getActiveEditor } from "../util/editor";

async function copy(value: string): Promise<void> {
  await vscode.env.clipboard.writeText(value);
  vscode.window.setStatusBarMessage(`Sparks: copied ${value}`, 2500);
}

export async function copyRelativePath(): Promise<void> {
  const editor = getActiveEditor();
  if (!editor) {
    return;
  }
  await copy(vscode.workspace.asRelativePath(editor.document.uri, false));
}

export async function copyAbsolutePath(): Promise<void> {
  const editor = getActiveEditor();
  if (!editor) {
    return;
  }
  await copy(editor.document.uri.fsPath);
}

export async function copyFileName(): Promise<void> {
  const editor = getActiveEditor();
  if (!editor) {
    return;
  }
  await copy(path.basename(editor.document.uri.fsPath));
}
