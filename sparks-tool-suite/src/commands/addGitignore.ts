import * as vscode from "vscode";
import { extensionFile, workspaceRootFor } from "../util/workspace";

interface TemplateItem extends vscode.QuickPickItem {
  fileName: string;
}

export async function addGitignore(context: vscode.ExtensionContext): Promise<void> {
  const root = workspaceRootFor(vscode.window.activeTextEditor?.document.uri);
  if (!root) {
    vscode.window.showErrorMessage("Sparks: open a folder before adding a .gitignore.");
    return;
  }

  const templatesDir = extensionFile(context, "templates", "gitignore");
  let entries: [string, vscode.FileType][];
  try {
    entries = await vscode.workspace.fs.readDirectory(templatesDir);
  } catch {
    vscode.window.showErrorMessage("Sparks: gitignore templates are missing from the extension.");
    return;
  }

  const items: TemplateItem[] = entries
    .filter(([name, type]) => type === vscode.FileType.File && name.endsWith(".gitignore"))
    .map(([name]) => ({
      label: name.replace(/\.gitignore$/i, ""),
      description: name,
      fileName: name
    }))
    .sort((a, b) => a.label.localeCompare(b.label));

  if (items.length === 0) {
    vscode.window.showErrorMessage("Sparks: no gitignore templates were found.");
    return;
  }

  const picked = await vscode.window.showQuickPick(items, {
    title: "Sparks: Add .gitignore",
    placeHolder: "Select one or more templates",
    canPickMany: true
  });
  if (!picked || picked.length === 0) {
    return;
  }

  const chunks: string[] = [];
  for (const item of picked) {
    const uri = vscode.Uri.joinPath(templatesDir, item.fileName);
    const bytes = await vscode.workspace.fs.readFile(uri);
    chunks.push(`# ${item.label}\n` + Buffer.from(bytes).toString("utf8").trim() + "\n");
  }
  const incoming = chunks.join("\n");

  const target = vscode.Uri.joinPath(root, ".gitignore");
  let existing: string | undefined;
  try {
    existing = Buffer.from(await vscode.workspace.fs.readFile(target)).toString("utf8");
  } catch {
    existing = undefined;
  }

  let output = incoming;
  if (existing !== undefined) {
    const choice = await vscode.window.showQuickPick(["Append", "Overwrite", "Cancel"], {
      title: ".gitignore already exists",
      placeHolder: "Choose how to write the selected templates"
    });
    if (!choice || choice === "Cancel") {
      return;
    }
    if (choice === "Append") {
      const prefix = existing.endsWith("\n") || existing.length === 0 ? existing : existing + "\n";
      output = prefix + "\n" + incoming;
    }
  }

  await vscode.workspace.fs.writeFile(target, Buffer.from(output, "utf8"));
  const doc = await vscode.workspace.openTextDocument(target);
  await vscode.window.showTextDocument(doc, { preview: false });
}
