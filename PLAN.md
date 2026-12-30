# Sparks Tool Suite — VS Code Streamlining Plan

*Written Sunday 20 December 2026 for SP-MAIN (VS Code 1.151.1). Based on the audit in `AUDIT.md` next to this file.*

> **Nothing has been changed on SP-MAIN.** No extensions have been uninstalled and no files or folders deleted. Everything in Section 3 waits for your go-ahead.

---

## Where things stand

| Item | Now |
|---|---|
| Active extensions | **104** |
| Folders in `%USERPROFILE%\.vscode\extensions` | **113** (3,460.6 MB) |
| Leftover / stale folders | **9 folders, 839.6 MB** |
| Extensions that load at startup (`*` or `onStartupFinished`) | **29** |

**Startup loaders (29):**
- `*` (loads straight away): Peacock, vscode-decompiler, TXT Syntax
- `onStartupFinished`: Twinny, GitLens, GitHub Pull Requests, GitLab Workflow, Git Graph RS, Git Graph Libre, GitDoc, GistFS, CodeTour, Remote Containers, Remote WSL, .NET Install Tool, ESLint, EditorConfig, Project Manager, Better Todo Tree, Error Lens, vscode-icons, vscode-pets, CraftOS-PC, Pester Test, Better Align, Sort JSON, Color Info

**The honest bit:** the tiny single-purpose utilities are mostly clutter rather than the real slowdown (all ten DIY candidates together are only about 6 MB). The big wins for loading times are (1) the startup Git tools and startup novelties, (2) the heavy language stacks you may not use, and (3) the 840 MB of leftovers. The tool suite is still well worth building: it replaces up to ten little extensions with one that loads nothing until you actually run a command, and it's yours to change.

**Rough outcome if everything below is agreed:**

| Stage | Active extensions | Startup loaders | Disk freed |
|---|---:|---:|---:|
| Now | 104 | 29 | — |
| After Tier 1 | 90 | 25 | 839.6 MB leftovers + 23.7 MB |
| After Tier 2 (if all picked) | about 63 | about 16 | about 885 MB more |
| After Tier 3 (tool suite installed) | about 54 + 1 | about 14 | about 6 MB |

---

## Section 1: All-Rounder Picks for Every Overlap Group

Rule used: pick **one** thing per job, preferring something you already have or plain built-in VS Code. No new extensions are recommended.

| Overlap group | Installed now | **All-rounder pick** | Replaces / can drop | Why this one |
|---|---|---|---|---|
| **Git graph, history, blame** | GitLens 19.8.0, Git Graph RS 1.0.33, Git Graph Libre 1.12.3, Git History 0.6.20 | **GitLens** (`eamodio.gitlens`) | Git Graph Libre, Git History; Git Graph RS only if GitLens's graph does the job for you | GitLens already has the commit graph, file/line history and blame, and it's maintained. Drops up to 2 startup loaders (3 if Git Graph RS goes too). |
| **Git hosting (PRs, issues, MRs)** | GitHub Pull Requests 0.188.0, GitLab Workflow 7.11.1, GitHub Projects 1.0.0 | **GitHub Pull Requests** (`github.vscode-pull-request-github`) | GitHub Projects (old, engine ^1.53); GitLab Workflow unless you actually use GitLab | Official Microsoft extension for PRs and issues. GitLab Workflow is 196 MB and loads at startup. |
| **Git automation** | GitDoc 0.2.3 | **Built-in Git** (+ `git.autofetch`, already on) | GitDoc | Auto-committing on save is risky for a project repo, and it loads at startup. |
| **Lua** | Lua (sumneko) 3.19.4, Lua (keyring) 0.0.9, ComputerCraft 1.1.2 | **Lua Language Server (sumneko)** (`sumneko.lua`) | keyring.lua | Two extensions both claim the `lua` language and can clash. sumneko gives real completion, diagnostics and go-to-definition. |
| **Colour helpers** | Color Picker (anseki) 0.4.5, Color Info 0.7.2 | **Built-in colour decorators** (`"editor.colorDecorators": true`) | Color Info, Color Picker | Built-in swatches plus a click-to-open picker cover both. Color Info loads at startup. |
| **Markdown** | Markdown All in One 3.6.3, Markdown Checkbox 0.4.0, Markdown Preview GitHub Styles 2.2.0 | **Markdown All in One** (`yzhang.markdown-all-in-one`) | Markdown Checkbox | All in One handles shortcuts, lists and tables; task lists already render in the built-in preview. GitHub Styles is only preview CSS, keep it if you like the GitHub look. |
| **Run .exe / .bat / scripts** | exe Runner 1.2.1, Batch Runner 1.4.0, Execoder 0.0.1 | **Built-in tasks** (`tasks.json`) + the terminal | exe Runner, Batch Runner, Execoder (abandoned) | Tasks run any file with F5/keybinding, no extension needed. The tool suite can add a one-key "Run Current File" if you prefer that. |
| **C/C++ tooling** | C/C++ 1.36.0, C++ Extension Pack, C/C++ Themes, C++ DevTools, CMake Tools, Makefile Tools, LLDB DAP | **C/C++** (`ms-vscode.cpptools`) + **CMake Tools** if you use CMake | C/C++ Themes (old UI themes), C++ Extension Pack (bundle only); C++ DevTools, Makefile Tools, LLDB DAP if unused | C/C++ already does IntelliSense, building and debugging. Packs add list entries but no features. |
| **Python** | Python, Pylance, debugpy, Python Environments, Python Extension Pack, Python Indent, autoDocstring, Django, Jinja, Pygame snippets | **Python + Pylance + debugpy + Python Environments** (Microsoft set) | Python Extension Pack (bundle only); Django unless you use Django | That's the official, current Python stack. Indent, autoDocstring and Jinja are small and only load for Python, so keep them if handy. |
| **PHP** | PHP Tools 62.75 MB, IntelliPHP 100.15 MB, Composer 0.54 MB, PHP Profiler 0.52 MB | **PHP Tools** (only if you do PHP at all) | All four (about 164 MB) if you don't do PHP | PHP Tools is a bundle that pulls the other three in. It's all-or-nothing. |
| **PowerShell pack utilities** | PowerShell Extension Pack (lists 28 extensions) and the small utilities it pulled in | **PowerShell** (`ms-vscode.powershell`) | PowerShell Extension Pack entry, plus the tiny duplicates covered elsewhere in this table | The pack is just a bundle; removing it doesn't remove what it installed, but reinstalling it brings the clutter back. |
| **Remote development** | Remote SSH, Remote SSH Edit, Remote WSL, Dev Containers, Remote Explorer, Remote Server (Tunnels), Remote Development pack, Container Tools | **Remote SSH / Remote WSL / Dev Containers**, whichever you connect with | Remote Development pack (bundle only); Remote Tunnels (`ms-vscode.remote-server`) if unused | Bundles do nothing themselves. |
| **Jupyter** | Jupyter, Jupyter Keymap, Jupyter Renderers, Cell Tags, Slideshow | **Jupyter + Renderers** (if you use notebooks) | Cell Tags, Slideshow if unused | Small, but clutter if notebooks aren't part of your work. |
| **Project switching** | Project Manager 13.2.0 | **Built-in File > Open Recent** / `.code-workspace` files | Project Manager (optional; it loads at startup) | Built-in covers most of it. Your call, since it's handy if you jump between many folders. |
| **Snippets** | HTML5 Boilerplate, CodeAssist snippets, Pygame snippets | **Your own snippets file** (Configure Snippets) | HTML5 Boilerplate (and the others if you like) | Snippets need no extension code at all. |
| **AI completion** | Twinny 4.3.28 | **Twinny**, only if you use it | Twinny if idle (268 MB, startup) | It runs local models, which fits your local-AI preference, but it's heavy if you don't use it. |

---

## Section 2: Sparks Tool Suite (`SkywereIndustries.sparks-tool-suite`) — Build Plan for Next Week

Same publisher as your own `s8box-support` extension.

### 2.1 Architecture

- **One** TypeScript VS Code extension, bundled into a single `dist/extension.js` with **esbuild**.
- **Strictly lazy activation:** every activation event is `onCommand:...` (or `onLanguage:` only if a feature truly needs it, which none here do). Nothing loads at startup, so the impact is **0 ms**.
- **Zero telemetry**, no network calls, no background daemons, no file watchers, no status-bar polling.
- Each command module is only imported/run when its command fires.
- No runtime dependencies beyond the `vscode` API (Node built-ins only), so the `.vsix` stays tiny.

### 2.2 Project layout

```
D:\Development\VSCode\Sparks-Tool-Suite\
├─ PLAN.md                  (this file)
├─ AUDIT.md                 (the original audit)
└─ sparks-tool-suite\
   ├─ package.json
   ├─ tsconfig.json
   ├─ esbuild.mjs
   ├─ .vscodeignore
   ├─ README.md
   ├─ CHANGELOG.md
   ├─ templates\
   │  └─ gitignore\          (VisualStudio.gitignore, Python.gitignore, Unreal/S&box.gitignore, ...)
   ├─ snippets\
   │  └─ html.code-snippets  (HTML5 boilerplate)
   └─ src\
      ├─ extension.ts        (registers all commands, nothing else)
      ├─ util\
      │  ├─ editor.ts        (selection helpers)
      │  └─ workspace.ts     (workspace root, path helpers)
      └─ commands\
         ├─ toggleQuotes.ts
         ├─ sortJson.ts
         ├─ align.ts
         ├─ filterLines.ts
         ├─ runFile.ts
         ├─ addGitignore.ts
         ├─ pasteImage.ts
         ├─ copyPath.ts
         └─ trimWhitespace.ts
```

### 2.3 `package.json`

```json
{
  "name": "sparks-tool-suite",
  "displayName": "Sparks Tool Suite",
  "description": "Small, lazy-loaded editor utilities with no telemetry.",
  "publisher": "SkywereIndustries",
  "version": "0.1.0",
  "private": true,
  "engines": { "vscode": "^1.90.0" },
  "categories": ["Other"],
  "main": "./dist/extension.js",
  "activationEvents": [
    "onCommand:sparks.toggleQuotes",
    "onCommand:sparks.sortJson",
    "onCommand:sparks.align",
    "onCommand:sparks.filterLines",
    "onCommand:sparks.filterLinesOut",
    "onCommand:sparks.runFile",
    "onCommand:sparks.addGitignore",
    "onCommand:sparks.pasteImage",
    "onCommand:sparks.copyRelativePath",
    "onCommand:sparks.trimTrailingWhitespace"
  ],
  "contributes": {
    "commands": [
      { "command": "sparks.toggleQuotes", "title": "Sparks: Toggle Quotes" },
      { "command": "sparks.sortJson", "title": "Sparks: Sort JSON Keys" },
      { "command": "sparks.align", "title": "Sparks: Align Selection" },
      { "command": "sparks.filterLines", "title": "Sparks: Filter Lines (Keep Matches)" },
      { "command": "sparks.filterLinesOut", "title": "Sparks: Filter Lines (Remove Matches)" },
      { "command": "sparks.runFile", "title": "Sparks: Run Current File" },
      { "command": "sparks.addGitignore", "title": "Sparks: Add .gitignore" },
      { "command": "sparks.pasteImage", "title": "Sparks: Paste Image into Markdown" },
      { "command": "sparks.copyRelativePath", "title": "Sparks: Copy Relative Path" },
      { "command": "sparks.trimTrailingWhitespace", "title": "Sparks: Trim Trailing Whitespace" }
    ],
    "keybindings": [
      { "command": "sparks.toggleQuotes", "key": "ctrl+shift+'", "when": "editorTextFocus" },
      { "command": "sparks.runFile", "key": "ctrl+alt+r", "when": "editorTextFocus" }
    ],
    "snippets": [
      { "language": "html", "path": "./snippets/html.code-snippets" }
    ],
    "configuration": {
      "title": "Sparks Tool Suite",
      "properties": {
        "sparks.align.characters": {
          "type": "array", "default": ["=", ":", "=>", ","],
          "description": "Characters to align on, tried in order."
        },
        "sparks.pasteImage.folder": {
          "type": "string", "default": "images",
          "description": "Folder (next to the Markdown file) where pasted images are saved."
        },
        "sparks.runFile.terminalName": {
          "type": "string", "default": "Sparks Run"
        }
      }
    }
  },
  "scripts": {
    "build": "node esbuild.mjs",
    "watch": "node esbuild.mjs --watch",
    "package": "node esbuild.mjs --production && npx @vscode/vsce package --no-dependencies"
  },
  "devDependencies": {
    "@types/node": "^22",
    "@types/vscode": "^1.90.0",
    "esbuild": "^0.24.0",
    "typescript": "^5.6.0"
  }
}
```

> Note: `snippets` contributions are static files, so the HTML5 boilerplate is available without activating the extension at all.

### 2.4 `esbuild.mjs`

```js
import * as esbuild from "esbuild";

const production = process.argv.includes("--production");
const watch = process.argv.includes("--watch");

const ctx = await esbuild.context({
  entryPoints: ["src/extension.ts"],
  bundle: true,
  outfile: "dist/extension.js",
  external: ["vscode"],
  format: "cjs",
  platform: "node",
  target: "node20",
  sourcemap: !production,
  minify: production,
  logLevel: "info"
});

if (watch) await ctx.watch();
else { await ctx.rebuild(); await ctx.dispose(); }
```

### 2.5 `.vscodeignore`

```
.vscode/**
src/**
node_modules/**
esbuild.mjs
tsconfig.json
**/*.map
**/*.ts
PLAN.md
AUDIT.md
```

### 2.6 `src/extension.ts`

```ts
import * as vscode from "vscode";

export function activate(context: vscode.ExtensionContext) {
  const reg = (id: string, load: () => Promise<(...a: unknown[]) => unknown>) =>
    context.subscriptions.push(
      vscode.commands.registerCommand(id, async (...args: unknown[]) => (await load())(...args))
    );

  reg("sparks.toggleQuotes", async () => (await import("./commands/toggleQuotes")).toggleQuotes);
  reg("sparks.sortJson", async () => (await import("./commands/sortJson")).sortJson);
  reg("sparks.align", async () => (await import("./commands/align")).align);
  reg("sparks.filterLines", async () => (await import("./commands/filterLines")).filterLines(true));
  reg("sparks.filterLinesOut", async () => (await import("./commands/filterLines")).filterLines(false));
  reg("sparks.runFile", async () => (await import("./commands/runFile")).runFile);
  reg("sparks.addGitignore", async () => (await import("./commands/addGitignore")).addGitignore(context));
  reg("sparks.pasteImage", async () => (await import("./commands/pasteImage")).pasteImage);
  reg("sparks.copyRelativePath", async () => (await import("./commands/copyPath")).copyRelativePath);
  reg("sparks.trimTrailingWhitespace", async () => (await import("./commands/trimWhitespace")).trimTrailingWhitespace);
}

export function deactivate() {}
```

*(Since the whole thing is bundled by esbuild, the dynamic imports are inlined into one file but still only run when the command fires. Plain static imports are fine too; the code is tiny either way.)*

### 2.7 Module-by-module design

| Module | Replaces | What it does | How | Effort |
|---|---|---|---|---|
| `toggleQuotes.ts` | Toggle Quotes (`britesnow.vscode-toggle-quotes`) | Cycles the quote style around the selection or the string under the cursor: `"` -> `'` -> backtick -> `"` | For each selection: if empty, expand to the quoted string around the cursor (scan left/right on the same line for a matching quote); swap the first and last characters; escape/unescape inner quotes of the new style | Very easy |
| `sortJson.ts` | Sort JSON (`thinker.sort-json`) | Sorts object keys alphabetically, recursively, on the selection or whole document | `JSON.parse` then recursive sort then `JSON.stringify(obj, null, indent)` using the editor's tab size. Uses JSONC-tolerant parsing only if needed; on parse error, show the error and change nothing. Also fix trailing commas if you want (optional) | Very easy |
| `align.ts` | Better Align (`chouzz.vscode-better-align`) | Lines up the selected lines on `=`, `:`, `=>` or `,` | For each selected line find the first alignment character (skipping ones inside strings); compute the max column; pad with spaces before it. Multi-cursor: align each cursor's block | Easy |
| `filterLines.ts` | Filter Line (`everettjf.filter-line`) | Asks for a regex (and optional flags), opens a new untitled document with only matching lines (or without them) | `showInputBox` with live validation -> `new RegExp` -> filter `document.getText().split(/\r?\n/)` -> `openTextDocument({ content, language })` | Easy |
| `runFile.ts` | exe Runner (`brandonfowler.exe-runner`), Batch Runner (`nilssoderman.batch-runner`), Execoder | Runs the current file: `.exe` directly, `.bat`/`.cmd` via `cmd /c`, `.ps1` via PowerShell, `.py` via `python` | Save if dirty; reuse or create a terminal named from settings; `sendText` with a properly quoted path. Working directory = the file's folder | Very easy |
| `addGitignore.ts` | gitignore (`codezombiech.gitignore`) | Quick pick of templates bundled in `templates/gitignore/`, writes `.gitignore` at the workspace root | `showQuickPick` (multi-select to combine) -> if `.gitignore` exists, offer append / overwrite / cancel -> write with `workspace.fs` -> open it | Easy |
| `pasteImage.ts` | Paste Image (`mushan.vscode-paste-image`) | Pastes a clipboard image into Markdown (and optionally HTML) as a saved PNG plus `![](images/name.png)` | On Windows, read the clipboard image via PowerShell: `powershell -NoProfile -STA -Command "Add-Type -AssemblyName System.Windows.Forms; $i=[Windows.Forms.Clipboard]::GetImage(); if($i){$i.Save('<tmp>.png',[Drawing.Imaging.ImageFormat]::Png)}"`, then copy into `<md folder>/<folder setting>/` with a timestamped name. Fallback: VS Code's built-in image paste for Markdown if you don't need custom names | Medium |
| `copyPath.ts` | (nice extra) | Copies the current file's workspace-relative path | `workspace.asRelativePath` -> `env.clipboard.writeText` | Trivial |
| `trimWhitespace.ts` | (nice extra, replaces nothing you have) | Trims trailing whitespace on all lines | One `editor.edit` over the document | Trivial |
| Snippets: `snippets/html.code-snippets` | HTML5 Boilerplate (`sidthesloth.html5-boilerplate`), optionally CodeAssist / Pygame snippets | `html5` prefix expands to a full HTML5 page | Static snippet file, no code | Trivial |
| *(not built)* | Color Picker (`anseki.vscode-color`), Color Info | — | Use built-in colour decorators | n/a |
| *(not built)* | Markdown Checkbox | — | Built-in preview | n/a |

Suggested `toggleQuotes` core:

```ts
import * as vscode from "vscode";

const NEXT: Record<string, string> = { '"': "'", "'": "`", "`": '"' };

export async function toggleQuotes() {
  const editor = vscode.window.activeTextEditor;
  if (!editor) return;
  const doc = editor.document;

  await editor.edit(b => {
    for (const sel of editor.selections) {
      let range: vscode.Range | null = sel.isEmpty ? null : new vscode.Range(sel.start, sel.end);
      if (!range) {
        const line = doc.lineAt(sel.active.line).text;
        const col = sel.active.character;
        for (const q of Object.keys(NEXT)) {
          const l = line.lastIndexOf(q, col - 1);
          const r = line.indexOf(q, col);
          if (l !== -1 && r !== -1 && r > l) {
            range = new vscode.Range(sel.active.line, l, sel.active.line, r + 1);
            break;
          }
        }
      }
      if (!range) continue;
      const text = doc.getText(range);
      const open = text[0];
      const next = NEXT[open];
      if (!next || text[text.length - 1] !== open) continue;
      const inner = text.slice(1, -1).split("\\" + open).join(open).split(next).join("\\" + next);
      b.replace(range, next + inner + next);
    }
  });
}
```

Suggested `sortJson` core:

```ts
import * as vscode from "vscode";

function sortDeep(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(sortDeep);
  if (v && typeof v === "object") {
    return Object.keys(v as object).sort((a, b) => a.localeCompare(b))
      .reduce<Record<string, unknown>>((o, k) => { o[k] = sortDeep((v as Record<string, unknown>)[k]); return o; }, {});
  }
  return v;
}

export async function sortJson() {
  const editor = vscode.window.activeTextEditor;
  if (!editor) return;
  const range = editor.selection.isEmpty
    ? new vscode.Range(editor.document.positionAt(0), editor.document.positionAt(editor.document.getText().length))
    : new vscode.Range(editor.selection.start, editor.selection.end);
  const src = editor.document.getText(range);
  try {
    const indent = editor.options.insertSpaces ? Number(editor.options.tabSize) : "\t";
    const out = JSON.stringify(sortDeep(JSON.parse(src)), null, indent as number | string);
    await editor.edit(b => b.replace(range, out));
  } catch (e) {
    vscode.window.showErrorMessage("Sparks: not valid JSON, nothing changed. " + (e as Error).message);
  }
}
```

### 2.8 Native VS Code replacements (no extension code needed)

**`settings.json` (User):**
```json
{
  "editor.colorDecorators": true,
  "editor.defaultColorDecorators": "auto",
  "markdown.editor.drop.enabled": true,
  "files.trimTrailingWhitespace": false
}
```
Clicking a colour swatch opens the built-in picker, which covers Color Info and Color Picker. VS Code also pastes images into Markdown natively now (copy an image, paste into a `.md`), which may be enough to skip the Paste Image module.

**`tasks.json` (workspace, or User Tasks):**
```json
{
  "version": "2.0.0",
  "tasks": [
    { "label": "Run EXE", "type": "shell", "command": "${file}", "problemMatcher": [], "presentation": { "panel": "dedicated" } },
    { "label": "Run BAT", "type": "shell", "command": "cmd.exe", "args": ["/c", "${file}"], "problemMatcher": [] },
    { "label": "Run PS1", "type": "shell", "command": "pwsh", "args": ["-NoProfile", "-File", "${file}"], "problemMatcher": [] }
  ]
}
```

**`keybindings.json`:**
```json
[
  { "key": "ctrl+alt+r", "command": "workbench.action.tasks.runTask", "args": "Run EXE", "when": "resourceExtname == .exe" },
  { "key": "ctrl+alt+r", "command": "workbench.action.tasks.runTask", "args": "Run BAT", "when": "resourceExtname == .bat" }
]
```
*(Only needed if you'd rather use tasks than the tool suite's Run Current File.)*

**Snippets** (`html.json` via *Configure Snippets*):
```json
{
  "HTML5 boilerplate": {
    "prefix": "html5",
    "body": [
      "<!DOCTYPE html>",
      "<html lang=\"en\">",
      "<head>",
      "  <meta charset=\"UTF-8\">",
      "  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">",
      "  <title>${1:Title}</title>",
      "</head>",
      "<body>",
      "  $0",
      "</body>",
      "</html>"
    ]
  }
}
```

**gitignore:** keep a template in your snippets, or run `dotnet new gitignore` in .NET projects.

**Filter lines:** built-in Search (Ctrl+Shift+F) with regex, or `Select > Select All Occurrences`; in the terminal, `Select-String`.

### 2.9 Build, test and package checklist for next week

**Setup**
- [ ] Check Node.js and npm are installed: `node -v`, `npm -v`
- [ ] `cd D:\Development\VSCode\Sparks-Tool-Suite` and create `sparks-tool-suite` with the layout above
- [ ] `npm install`
- [ ] Add a `.vscode/launch.json` with an "Extension" launch config so F5 opens an Extension Development Host

**Build**
- [ ] `npm run build` and check `dist/extension.js` appears
- [ ] `npx tsc --noEmit` for type errors

**Test in the Extension Development Host (F5)**
- [ ] Run each command from the Command Palette and check it appears only after first use
- [ ] Toggle Quotes: selection, cursor inside a string, nested quotes, backticks
- [ ] Sort JSON: whole file, selection, invalid JSON (must change nothing), JSONC
- [ ] Align: `=`, `:`, `=>`, mixed indentation, multi-cursor
- [ ] Filter Lines: keep and remove, bad regex (must show an error, not crash)
- [ ] Run Current File: `.exe`, `.bat`, `.ps1`, `.py`, paths with spaces
- [ ] Add .gitignore: new file, existing file (append/overwrite/cancel)
- [ ] Paste Image: screenshot on clipboard, no image on clipboard, Markdown in a subfolder
- [ ] Check **Help > Startup Performance** (or *Developer: Show Running Extensions*): the suite must not be listed until a command runs
- [ ] Confirm no network calls (no telemetry)

**Package and install locally**
- [ ] `npm run package` (runs esbuild in production mode, then `vsce package`)
- [ ] Check `sparks-tool-suite-0.1.0.vsix` size (should be well under 1 MB)
- [ ] `code --install-extension sparks-tool-suite-0.1.0.vsix`
- [ ] Restart VS Code and re-test the commands
- [ ] Only then run the **Tier 3** uninstall list (Section 3.3)

---

## Section 3: Tiered Cleanup Plan (Waiting for Sparks's Go-Ahead)

> Nothing here has been run. Close all VS Code windows after uninstalling so removed extensions are fully cleared.

### 3.1 Tier 1 — Safe, Zero-Risk Cleanup (Ready Now)

**A. Leftover / stale folders — 9 folders, 839.6 MB** (in `%USERPROFILE%\.vscode\extensions`)

| Folder | What it is | Size |
|---|---|---:|
| `.6c85fe45-abee-427b-b0bc-45265ff74ae1` | Twinny 4.2.7 (old), temp update folder | 190.76 MB |
| `gitlab.gitlab-workflow-7.3.0` | GitLab Workflow 7.3.0 (old), in `.obsolete` | 172.55 MB |
| `.b2ebb65b-3c51-4e22-97eb-db10807bfef8` | C/C++ 1.35.2 (old), temp update folder | 163.84 MB |
| `.2f04ad30-d65c-4b3e-bffd-1553037b1f1e` | C# Dev Kit 3.40.210 (old), temp update folder | 150.46 MB |
| `redhat.vscode-xml-0.29.3-win32-x64` | XML 0.29.3 (old), in `.obsolete` | 69.52 MB |
| `.a91c8eba-c282-4848-ba50-11c730dae4e0` | Pylance 2026.4.1 (same as current), temp folder | 67.84 MB |
| `github.vscode-pull-request-github-0.170.0` | GitHub PRs 0.170.0 (old) | 9.12 MB |
| `github.vscode-pull-request-github-0.172.0` | GitHub PRs 0.172.0 (old) | 9.14 MB |
| `rangav.vscode-thunder-client-3.2.7` | Thunder Client 3.2.7 (old), in `.obsolete` | 6.42 MB |
| **Total** | | **839.6 MB** |

Gentlest route: fully close VS Code, start it again, and see whether it clears them itself (it normally does). Anything left can be deleted by hand with VS Code closed, once you OK it.

**B. Duplicates, clashes, redundant, abandoned and empty pack bundles — 14 extensions, about 23.7 MB**

| # | Extension | ID | Size (MB) | Loads at startup? | Why it's safe to drop |
|---|---|---|---:|---|---|
| 1 | Git Graph Libre | `plohnensoftware.git-graph-libre` | 8.09 | yes | Duplicate of GitLens's commit graph |
| 2 | Git History | `donjayamanne.githistory` | 1.79 | no | Duplicate of GitLens history |
| 3 | GitDoc | `vsls-contrib.gitdoc` | 2.50 | yes | Auto-commit/push on save; startup loader; largely unmaintained |
| 4 | Lua (keyring) | `keyring.lua` | 0.10 | no | Clashes with sumneko.lua over the `lua` language |
| 5 | Color Info | `bierner.color-info` | 0.21 | yes | Built-in colour decorators cover it |
| 6 | Markdown Checkbox | `bierner.markdown-checkbox` | 0.22 | no | Built-in preview and Markdown All in One cover it |
| 7 | TXT Syntax | `xshrim.txt-syntax` | 0.10 | yes (`*`) | Loads straight away just to highlight plain text |
| 8 | C/C++ Themes | `ms-vscode.cpptools-themes` | 0.29 | no | Old UI themes, no features |
| 9 | Execoder | `mazycrazy.execoder` | 0.04 | no | 0.0.1, looks abandoned |
| 10 | GitHub Projects | `pod212.vscode-github-projects` | 9.88 | no | Old third-party extension (engine ^1.53) |
| 11 | PowerShell Extension Pack | `justin-grote.powershell-extension-pack` | 0.40 | no | Bundle only; removing it keeps its installed parts |
| 12 | Python Extension Pack | `donjayamanne.python-extension-pack` | 0.05 | no | Bundle only |
| 13 | C++ Extension Pack | `ms-vscode.cpptools-extension-pack` | 0.01 | no | Bundle only |
| 14 | Remote Development pack | `ms-vscode-remote.vscode-remote-extensionpack` | 0.04 | no | Bundle only |
| | **Total** | | **23.72** | **4 startup loaders** | |

**Tier 1 result:** 14 extensions removed, 104 -> **90** active; startup loaders 29 -> **25**; about **863 MB** freed including leftovers.

```powershell
# Tier 1 — only after Sparks approves
code --uninstall-extension plohnensoftware.git-graph-libre
code --uninstall-extension donjayamanne.githistory
code --uninstall-extension vsls-contrib.gitdoc
code --uninstall-extension keyring.lua
code --uninstall-extension bierner.color-info
code --uninstall-extension bierner.markdown-checkbox
code --uninstall-extension xshrim.txt-syntax
code --uninstall-extension ms-vscode.cpptools-themes
code --uninstall-extension mazycrazy.execoder
code --uninstall-extension pod212.vscode-github-projects
code --uninstall-extension justin-grote.powershell-extension-pack
code --uninstall-extension donjayamanne.python-extension-pack
code --uninstall-extension ms-vscode.cpptools-extension-pack
code --uninstall-extension ms-vscode-remote.vscode-remote-extensionpack
```

### 3.2 Tier 2 — Heavy / Niche / Preference Calls (Pick What You Don't Use)

| Extension | ID | Size (MB) | Loads at startup? | Keep only if... |
|---|---|---:|---|---|
| Twinny (local AI completion) | `rjmacarthy.twinny` | 268.52 | yes | You use local AI completion in VS Code |
| GitLab Workflow | `gitlab.gitlab-workflow` | 196.47 | yes | You use GitLab |
| Language Support for Java | `redhat.java` | 177.76 | no (on Java files) | You do Java |
| Debugger for Java | `vscjava.vscode-java-debug` | 3.91 | no | You do Java |
| PHP Tools | `devsense.phptools-vscode` | 62.75 | no (on PHP) | You do PHP |
| IntelliPHP | `devsense.intelli-php-vscode` | 100.15 | no | You do PHP |
| Composer | `devsense.composer-php-vscode` | 0.54 | no | You do PHP |
| PHP Profiler | `devsense.profiler-php-vscode` | 0.52 | no | You do PHP |
| Slang | `shader-slang.slang-language-extension` | 124.73 | no (on shaders) | You write Slang shaders |
| vscode-decompiler | `tintinweb.vscode-decompiler` | 36.97 | yes (`*`) | You decompile regularly |
| CodeTour | `vsls-contrib.codetour` | 23.50 | yes | You use tours (largely unmaintained) |
| vscode-pets | `tonybaloney.vscode-pets` | 16.13 | yes | You like the pets |
| Git Graph RS | `neophack.git-graph-rs` | 11.52 | yes | You prefer its graph to GitLens's |
| Japanese Language Pack | `ms-ceintl.vscode-language-pack-ja` | 4.35 | no | You use the Japanese UI (it's 1.148, older than VS Code 1.151) |
| Remote Tunnels (Remote Server) | `ms-vscode.remote-server` | 4.25 | no | You use tunnels |
| GistFS | `vsls-contrib.gistfs` | 2.70 | yes | You open gists in the editor (unmaintained) |
| CraftOS-PC | `jackmacwindows.craftos-pc` | 2.06 | yes | You play with ComputerCraft |
| Makefile Tools | `ms-vscode.makefile-tools` | 2.06 | no | You build with Makefiles |
| LLDB DAP | `llvm-vs-code-extensions.lldb-dap` | 1.24 | no | You debug with LLDB |
| Smali (smalise) | `loyieking.smalise` | 1.20 | no | You do Android/smali work |
| GMod SDK | `badgercode.gmod-sdk` | 0.84 | no | You mod Garry's Mod |
| Django | `batisteo.vscode-django` | 0.68 | no | You use Django |
| C++ DevTools | `ms-vscode.cpp-devtools` | 0.56 | no | You use it with Copilot |
| Inno Setup | `chouzz.vscode-innosetup` | 0.53 | no | You write installers |
| Jupyter Cell Tags | `ms-toolsai.vscode-jupyter-cell-tags` | 0.45 | no | You use notebooks |
| Jupyter Slideshow | `ms-toolsai.vscode-jupyter-slideshow` | 0.42 | no | You use notebooks |
| ComputerCraft | `jackmacwindows.vscode-computercraft` | 0.21 | no | You play with ComputerCraft |
| Peacock | `johnpapa.vscode-peacock` | 0.21 | yes (`*`) | You colour windows per workspace |
| Battlefield 1942 | `angelocarazzai.vscode-bf1942` | 0.14 | no | You mod BF1942 |
| AngelScript | `renesackers.angelscript` | 0.06 | no | You use AngelScript (S&box uses C#, so probably not) |
| VBScript | `darfka.vbscript` | 0.02 | no | You edit VBScript |
| G-code | `ml.nc-gcode` | 0.02 | no | You do CNC/G-code |

**If every Tier 2 item went:** 32 extensions, about **1,046 MB**, and startup loaders down by about **9**.

Optional extras, lower value: Project Manager (`alefragnani.project-manager`, 2.89 MB, startup) if Open Recent is enough; Zip Explorer (`slevesque.vscode-zipexplorer`, 0.47 MB) if 7-Zip covers you; Regex Preview (`louiswt.regexp-preview`, 0.33 MB).

### 3.3 Tier 3 — Hold Until Next Week (replaced by `sparks-tool-suite`)

Keep these until the suite's `.vsix` is installed and tested.

| Extension | ID | Size (MB) | Loads at startup? | Replaced by |
|---|---|---:|---|---|
| Toggle Quotes | `britesnow.vscode-toggle-quotes` | 0.09 | no | `sparks.toggleQuotes` |
| Sort JSON | `thinker.sort-json` | 0.33 | yes | `sparks.sortJson` |
| Better Align | `chouzz.vscode-better-align` | 0.52 | yes | `sparks.align` |
| Filter Line | `everettjf.filter-line` | 0.08 | no | `sparks.filterLines` |
| exe Runner | `brandonfowler.exe-runner` | 0.10 | no | `sparks.runFile` / tasks |
| Batch Runner | `nilssoderman.batch-runner` | 0.02 | no | `sparks.runFile` / tasks |
| gitignore | `codezombiech.gitignore` | 0.04 | no | `sparks.addGitignore` |
| Paste Image | `mushan.vscode-paste-image` | 2.83 | no | `sparks.pasteImage` / built-in Markdown image paste |
| Color Picker | `anseki.vscode-color` | 0.64 | no | Built-in colour picker |
| HTML5 Boilerplate | `sidthesloth.html5-boilerplate` | 1.38 | no | Suite snippet / your own snippet |
| **Total** | | **6.03** | **2 startup loaders** | |

Ready for after the `.vsix` is installed:

```powershell
# Tier 3 — only after sparks-tool-suite is installed and tested
code --uninstall-extension britesnow.vscode-toggle-quotes
code --uninstall-extension thinker.sort-json
code --uninstall-extension chouzz.vscode-better-align
code --uninstall-extension everettjf.filter-line
code --uninstall-extension brandonfowler.exe-runner
code --uninstall-extension nilssoderman.batch-runner
code --uninstall-extension codezombiech.gitignore
code --uninstall-extension mushan.vscode-paste-image
code --uninstall-extension anseki.vscode-color
code --uninstall-extension sidthesloth.html5-boilerplate
```

---

## Appendix: all 104 active extensions (from the audit)

`alefragnani.project-manager`, `angelocarazzai.vscode-bf1942`, `anseki.vscode-color`, `badgercode.gmod-sdk`, `batisteo.vscode-django`, `bierner.color-info`, `bierner.markdown-checkbox`, `bierner.markdown-preview-github-styles`, `brandonfowler.exe-runner`, `britesnow.vscode-toggle-quotes`, `chouzz.vscode-better-align`, `chouzz.vscode-innosetup`, `codezombiech.gitignore`, `darfka.vbscript`, `dbaeumer.vscode-eslint`, `devsense.composer-php-vscode`, `devsense.intelli-php-vscode`, `devsense.phptools-vscode`, `devsense.profiler-php-vscode`, `donjayamanne.githistory`, `donjayamanne.python-extension-pack`, `eamodio.gitlens`, `editorconfig.editorconfig`, `everettjf.filter-line`, `fanaticpythoner.better-todo-tree`, `firefox-devtools.vscode-firefox-debug`, `geekidos.vdf`, `github.vscode-pull-request-github`, `gitlab.gitlab-workflow`, `jackmacwindows.craftos-pc`, `jackmacwindows.vscode-computercraft`, `johnpapa.vscode-peacock`, `justin-grote.github-actions-enhanced`, `justin-grote.powershell-extension-pack`, `kevinrose.vsc-python-indent`, `keyring.lua`, `llvm-vs-code-extensions.lldb-dap`, `louiswt.regexp-preview`, `loyieking.smalise`, `mazycrazy.execoder`, `ml.nc-gcode`, `ms-azuretools.vscode-containers`, `ms-ceintl.vscode-language-pack-ja`, `ms-dotnettools.csdevkit`, `ms-dotnettools.csharp`, `ms-dotnettools.vscode-dotnet-runtime`, `ms-python.debugpy`, `ms-python.python`, `ms-python.vscode-pylance`, `ms-python.vscode-python-envs`, `ms-toolsai.jupyter`, `ms-toolsai.jupyter-keymap`, `ms-toolsai.jupyter-renderers`, `ms-toolsai.vscode-jupyter-cell-tags`, `ms-toolsai.vscode-jupyter-slideshow`, `ms-vscode-remote.remote-containers`, `ms-vscode-remote.remote-ssh`, `ms-vscode-remote.remote-ssh-edit`, `ms-vscode-remote.remote-wsl`, `ms-vscode-remote.vscode-remote-extensionpack`, `ms-vscode.cmake-tools`, `ms-vscode.cpp-devtools`, `ms-vscode.cpptools`, `ms-vscode.cpptools-extension-pack`, `ms-vscode.cpptools-themes`, `ms-vscode.hexeditor`, `ms-vscode.makefile-tools`, `ms-vscode.powershell`, `ms-vscode.remote-explorer`, `ms-vscode.remote-server`, `mushan.vscode-paste-image`, `neophack.git-graph-rs`, `nilssoderman.batch-runner`, `njpwerner.autodocstring`, `omer.codeassistsnippets`, `plohnensoftware.git-graph-libre`, `pod212.vscode-github-projects`, `pspester.pester-test`, `rangav.vscode-thunder-client`, `redhat.java`, `redhat.vscode-commons`, `redhat.vscode-xml`, `redhat.vscode-yaml`, `renesackers.angelscript`, `rjmacarthy.twinny`, `shader-slang.slang-language-extension`, `sidthesloth.html5-boilerplate`, `skywereindustries.s8box-support`, `slevesque.vscode-zipexplorer`, `sumneko.lua`, `thinker.sort-json`, `tintinweb.vscode-decompiler`, `tonybaloney.vscode-pets`, `tushortz.pygame-snippets`, `tylerleonhardt.vscode-inline-values-powershell`, `usernamehw.errorlens`, `vscjava.vscode-java-debug`, `vscode-icons-team.vscode-icons`, `vsls-contrib.codetour`, `vsls-contrib.gistfs`, `vsls-contrib.gitdoc`, `wholroyd.jinja`, `xshrim.txt-syntax`, `yzhang.markdown-all-in-one`
