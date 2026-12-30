import * as fs from "fs/promises";
import * as path from "path";
import * as vscode from "vscode";
import { listZip, readZipEntry, safeExtractPath } from "../util/zip";

async function resolveZipUri(uri?: vscode.Uri): Promise<vscode.Uri | undefined> {
  if (uri?.fsPath) {
    return uri;
  }
  const active = vscode.window.activeTextEditor?.document.uri;
  if (active?.fsPath.toLowerCase().endsWith(".zip")) {
    return active;
  }
  const picked = await vscode.window.showOpenDialog({
    canSelectMany: false,
    filters: { Zip: ["zip"] },
    title: "Sparks: Choose a zip file"
  });
  return picked?.[0];
}

async function loadZip(uri: vscode.Uri): Promise<{ buf: Buffer; entries: ReturnType<typeof listZip> }> {
  const buf = Buffer.from(await vscode.workspace.fs.readFile(uri));
  return { buf, entries: listZip(buf) };
}

export async function listZipContents(uri?: vscode.Uri): Promise<void> {
  const target = await resolveZipUri(uri);
  if (!target) {
    return;
  }
  try {
    const { entries } = await loadZip(target);
    const lines = entries.map((entry) => `${entry.uncompressedSize.toString().padStart(10, " ")}  ${entry.name}`);
    const doc = await vscode.workspace.openTextDocument({
      content: `${path.basename(target.fsPath)}\n${entries.length} entries\n\n${lines.join("\n")}\n`,
      language: "plaintext"
    });
    await vscode.window.showTextDocument(doc, { preview: false });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    vscode.window.showErrorMessage("Sparks: could not read the zip. " + message);
  }
}

async function extractTo(uri: vscode.Uri, destination: string): Promise<void> {
  const { buf, entries } = await loadZip(uri);
  await fs.mkdir(destination, { recursive: true });
  for (const entry of entries) {
    const relative = safeExtractPath(destination, entry.name);
    const outPath = path.join(destination, relative);
    if (entry.name.endsWith("/")) {
      await fs.mkdir(outPath, { recursive: true });
      continue;
    }
    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, readZipEntry(buf, entry));
  }
}

export async function extractZipHere(uri?: vscode.Uri): Promise<void> {
  const target = await resolveZipUri(uri);
  if (!target) {
    return;
  }
  const destination = path.join(path.dirname(target.fsPath), path.basename(target.fsPath, path.extname(target.fsPath)));
  try {
    await extractTo(target, destination);
    vscode.window.showInformationMessage(`Sparks: extracted to ${destination}`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    vscode.window.showErrorMessage("Sparks: extract failed. " + message);
  }
}

export async function extractZip(uri?: vscode.Uri): Promise<void> {
  const target = await resolveZipUri(uri);
  if (!target) {
    return;
  }
  const picked = await vscode.window.showOpenDialog({
    canSelectFiles: false,
    canSelectFolders: true,
    canSelectMany: false,
    title: "Sparks: Extract zip to folder"
  });
  if (!picked?.[0]) {
    return;
  }
  try {
    await extractTo(target, picked[0].fsPath);
    vscode.window.showInformationMessage(`Sparks: extracted to ${picked[0].fsPath}`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    vscode.window.showErrorMessage("Sparks: extract failed. " + message);
  }
}
