import { randomUUID } from "crypto";
import * as vscode from "vscode";
import { getActiveEditor, selectionOrDocument } from "../util/editor";

async function mapSelection(transform: (text: string) => string): Promise<void> {
  const editor = getActiveEditor();
  if (!editor) {
    return;
  }
  await editor.edit((edit) => {
    for (const selection of editor.selections) {
      const range = selection.isEmpty ? selectionOrDocument(editor) : selection;
      edit.replace(range, transform(editor.document.getText(range)));
    }
  });
}

export async function base64Encode(): Promise<void> {
  await mapSelection((text) => Buffer.from(text, "utf8").toString("base64"));
}

export async function base64Decode(): Promise<void> {
  const editor = getActiveEditor();
  if (!editor) {
    return;
  }
  try {
    await mapSelection((text) => Buffer.from(text.trim(), "base64").toString("utf8"));
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    vscode.window.showErrorMessage("Sparks: could not decode Base64. " + message);
  }
}

export async function urlEncode(): Promise<void> {
  await mapSelection((text) => encodeURIComponent(text));
}

export async function urlDecode(): Promise<void> {
  try {
    await mapSelection((text) => decodeURIComponent(text));
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    vscode.window.showErrorMessage("Sparks: could not decode the URL text. " + message);
  }
}

export async function toUpper(): Promise<void> {
  await mapSelection((text) => text.toUpperCase());
}

export async function toLower(): Promise<void> {
  await mapSelection((text) => text.toLowerCase());
}

export async function insertUuid(): Promise<void> {
  const editor = getActiveEditor();
  if (!editor) {
    return;
  }
  const value = randomUUID();
  await editor.edit((edit) => {
    for (const selection of editor.selections) {
      edit.replace(selection, value);
    }
  });
}
