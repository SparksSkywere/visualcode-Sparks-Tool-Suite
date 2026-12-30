import { reverseLines, sortLines, uniqueLines } from "../util/core";
import { getActiveEditor, selectionOrDocument } from "../util/editor";

async function rewrite(transform: (text: string) => string): Promise<void> {
  const editor = getActiveEditor();
  if (!editor) {
    return;
  }
  const range = selectionOrDocument(editor);
  const next = transform(editor.document.getText(range));
  await editor.edit((edit) => edit.replace(range, next));
}

export async function sortSelectedLines(): Promise<void> {
  await rewrite((text) => sortLines(text, false));
}

export async function uniqueSelectedLines(): Promise<void> {
  await rewrite(uniqueLines);
}

export async function reverseSelectedLines(): Promise<void> {
  await rewrite(reverseLines);
}
