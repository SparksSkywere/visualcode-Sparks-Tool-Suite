import * as path from "path";
import * as vscode from "vscode";

export function workspaceRootFor(uri?: vscode.Uri): vscode.Uri | undefined {
  if (uri) {
    const folder = vscode.workspace.getWorkspaceFolder(uri);
    if (folder) {
      return folder.uri;
    }
  }
  return vscode.workspace.workspaceFolders?.[0]?.uri;
}

export function extensionFile(context: vscode.ExtensionContext, ...parts: string[]): vscode.Uri {
  return vscode.Uri.file(path.join(context.extensionPath, ...parts));
}

export function toPosix(p: string): string {
  return p.replace(/\\/g, "/");
}
