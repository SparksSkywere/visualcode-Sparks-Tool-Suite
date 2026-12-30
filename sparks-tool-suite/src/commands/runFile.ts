import * as path from "path";
import * as vscode from "vscode";
import { buildRunCommand, runnableKind } from "../util/core";
import { getActiveEditor } from "../util/editor";

export async function runFile(): Promise<void> {
  const editor = getActiveEditor();
  if (!editor) {
    return;
  }

  if (editor.document.isUntitled) {
    vscode.window.showErrorMessage("Sparks: save the file before running it.");
    return;
  }

  if (editor.document.isDirty) {
    const saved = await editor.document.save();
    if (!saved) {
      vscode.window.showErrorMessage("Sparks: could not save the file, so it was not run.");
      return;
    }
  }

  const filePath = editor.document.uri.fsPath;
  if (runnableKind(filePath) === "unsupported") {
    vscode.window.showErrorMessage("Sparks: run supports .exe, .bat, .cmd, .ps1 and .py files.");
    return;
  }

  const command = buildRunCommand(filePath, vscode.env.shell);
  if (!command) {
    return;
  }

  const name = vscode.workspace.getConfiguration("sparks").get<string>("runFile.terminalName", "Sparks Run");
  const cwd = path.dirname(filePath);
  const existing = vscode.window.terminals.find((terminal) => terminal.name === name);
  const terminal = existing ?? vscode.window.createTerminal({ name, cwd });
  terminal.show();
  terminal.sendText(command, true);
}
