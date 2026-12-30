import * as vscode from "vscode";

export function activate(context: vscode.ExtensionContext) {
  const reg = (id: string, load: () => Promise<(...args: unknown[]) => unknown>) =>
    context.subscriptions.push(
      vscode.commands.registerCommand(id, async (...args: unknown[]) => (await load())(...args))
    );

  const command = (id: string, loader: () => Promise<Record<string, (...args: never[]) => unknown>>, exportName: string) => {
    reg(id, async () => {
      const mod = await loader();
      return (...args: unknown[]) => mod[exportName](...(args as never[]));
    });
  };

  command("sparks.toggleQuotes", () => import("./commands/toggleQuotes"), "toggleQuotes");
  command("sparks.sortJson", () => import("./commands/sortJson"), "sortJson");
  command("sparks.formatJson", () => import("./commands/jsonFormat"), "formatJson");
  command("sparks.minifyJson", () => import("./commands/jsonFormat"), "minifyJson");
  command("sparks.align", () => import("./commands/align"), "align");
  reg("sparks.filterLines", async () => {
    const { filterLines } = await import("./commands/filterLines");
    return () => filterLines(true);
  });
  reg("sparks.filterLinesOut", async () => {
    const { filterLines } = await import("./commands/filterLines");
    return () => filterLines(false);
  });
  command("sparks.regexPreview", () => import("./commands/regex"), "regexPreview");
  command("sparks.runFile", () => import("./commands/runFile"), "runFile");
  reg("sparks.addGitignore", async () => {
    const { addGitignore } = await import("./commands/addGitignore");
    return () => addGitignore(context);
  });
  command("sparks.pasteImage", () => import("./commands/pasteImage"), "pasteImage");
  command("sparks.copyRelativePath", () => import("./commands/copyPath"), "copyRelativePath");
  command("sparks.copyAbsolutePath", () => import("./commands/copyPath"), "copyAbsolutePath");
  command("sparks.copyFileName", () => import("./commands/copyPath"), "copyFileName");
  command("sparks.trimTrailingWhitespace", () => import("./commands/trimWhitespace"), "trimTrailingWhitespace");
  command("sparks.sortLines", () => import("./commands/lines"), "sortSelectedLines");
  command("sparks.uniqueLines", () => import("./commands/lines"), "uniqueSelectedLines");
  command("sparks.reverseLines", () => import("./commands/lines"), "reverseSelectedLines");
  command("sparks.base64Encode", () => import("./commands/transform"), "base64Encode");
  command("sparks.base64Decode", () => import("./commands/transform"), "base64Decode");
  command("sparks.urlEncode", () => import("./commands/transform"), "urlEncode");
  command("sparks.urlDecode", () => import("./commands/transform"), "urlDecode");
  command("sparks.toUpper", () => import("./commands/transform"), "toUpper");
  command("sparks.toLower", () => import("./commands/transform"), "toLower");
  command("sparks.insertUuid", () => import("./commands/transform"), "insertUuid");
  command("sparks.toggleCheckbox", () => import("./commands/markdown"), "toggleCheckbox");
  reg("sparks.listZip", async () => {
    const { listZipContents } = await import("./commands/zip");
    return (uri?: unknown) => listZipContents(uri as vscode.Uri | undefined);
  });
  reg("sparks.extractZip", async () => {
    const { extractZip } = await import("./commands/zip");
    return (uri?: unknown) => extractZip(uri as vscode.Uri | undefined);
  });
  reg("sparks.extractZipHere", async () => {
    const { extractZipHere } = await import("./commands/zip");
    return (uri?: unknown) => extractZipHere(uri as vscode.Uri | undefined);
  });
}

export function deactivate() {}
