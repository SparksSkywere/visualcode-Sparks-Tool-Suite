import { toggleMarkdownCheckboxLine } from "../util/core";
import { getActiveEditor } from "../util/editor";

export async function toggleCheckbox(): Promise<void> {
  const editor = getActiveEditor();
  if (!editor) {
    return;
  }

  await editor.edit((edit) => {
    const lines = new Set<number>();
    for (const selection of editor.selections) {
      const start = selection.start.line;
      const end = selection.end.character === 0 && selection.end.line > start ? selection.end.line - 1 : selection.end.line;
      for (let line = start; line <= end; line++) {
        lines.add(line);
      }
    }
    for (const line of lines) {
      const current = editor.document.lineAt(line);
      const next = toggleMarkdownCheckboxLine(current.text);
      if (next !== current.text) {
        edit.replace(current.range, next);
      }
    }
  });
}
