import { spawn } from "child_process";
import * as fs from "fs/promises";
import * as os from "os";
import * as path from "path";
import * as vscode from "vscode";
import { timestampName } from "../util/core";
import { getActiveEditor } from "../util/editor";
import { toPosix } from "../util/workspace";

function runPowerShell(script: string): Promise<{ code: number; stderr: string }> {
  return new Promise((resolve, reject) => {
    const child = spawn(
      "powershell.exe",
      ["-NoProfile", "-STA", "-NonInteractive", "-Command", script],
      { windowsHide: true }
    );
    let stderr = "";
    child.stderr.on("data", (chunk) => {
      stderr += String(chunk);
    });
    child.on("error", reject);
    child.on("close", (code) => resolve({ code: code ?? 1, stderr }));
  });
}

async function saveClipboardPng(targetPath: string): Promise<boolean> {
  if (process.platform !== "win32") {
    vscode.window.showErrorMessage("Sparks: Paste Image currently reads the Windows clipboard.");
    return false;
  }

  const script = [
    "Add-Type -AssemblyName System.Windows.Forms",
    "Add-Type -AssemblyName System.Drawing",
    "$image = [Windows.Forms.Clipboard]::GetImage()",
    "if ($null -eq $image) { exit 2 }",
    `$image.Save(${JSON.stringify(targetPath)}, [System.Drawing.Imaging.ImageFormat]::Png)`
  ].join("; ");

  const result = await runPowerShell(script);
  if (result.code === 2) {
    vscode.window.showInformationMessage("Sparks: the clipboard does not contain an image.");
    return false;
  }
  if (result.code !== 0) {
    vscode.window.showErrorMessage("Sparks: could not read the clipboard image. " + result.stderr.trim());
    return false;
  }
  return true;
}

export async function pasteImage(): Promise<void> {
  const editor = getActiveEditor();
  if (!editor) {
    return;
  }

  const language = editor.document.languageId;
  if (language !== "markdown" && language !== "html") {
    vscode.window.showInformationMessage("Sparks: Paste Image works in Markdown and HTML files.");
    return;
  }

  if (editor.document.isUntitled) {
    vscode.window.showErrorMessage("Sparks: save the file before pasting an image.");
    return;
  }

  const folderName = vscode.workspace.getConfiguration("sparks").get<string>("pasteImage.folder", "images");
  const documentDir = path.dirname(editor.document.uri.fsPath);
  const imageDir = path.join(documentDir, folderName);
  await fs.mkdir(imageDir, { recursive: true });

  const fileName = `${timestampName()}.png`;
  const destination = path.join(imageDir, fileName);
  const tempPath = path.join(os.tmpdir(), `sparks-paste-${Date.now()}.png`);

  try {
    const saved = await saveClipboardPng(tempPath);
    if (!saved) {
      return;
    }
    await fs.copyFile(tempPath, destination);
  } finally {
    await fs.rm(tempPath, { force: true }).catch(() => undefined);
  }

  const relative = toPosix(path.join(folderName, fileName));
  const snippet = language === "html" ? `<img src="${relative}" alt="">` : `![](${relative})`;
  await editor.edit((edit) => {
    for (const selection of editor.selections) {
      edit.replace(selection, snippet);
    }
  });
}
