# VS Code Extensions Audit — SP-MAIN

*Audited Sunday 20 December 2026, around 19:45 UK time. Everything on SP-MAIN was read-only: nothing was uninstalled, disabled, deleted or changed.*

---

## TL;DR

- **104 active extensions** are installed in VS Code 1.151.1. The extensions folder has **113 folders** and takes up **3,460.6 MB (about 3.4 GB)**.
- **About 840 MB of that is dead weight:** 9 leftover folders from old versions or interrupted updates. None of them are loaded, but they waste disk space and make extension scans slower.
- **29 active extensions load at startup** (`*` or `onStartupFinished`). That includes **three Git history viewers**, **two startup Git services** (GitLab Workflow and GitDoc), **GitHub Pull Requests**, **GitLens**, and fun or novelty ones like **vscode-pets** and **CraftOS-PC**.
- **Biggest overlap:** Git tooling. There are **7 Git-related extensions** (GitLens, Git Graph RS, Git Graph Libre, Git History, GitDoc, GitHub PRs, GitLab Workflow), and 6 of them load at startup.
- **Extension packs pulled in clutter.** The *PowerShell Extension Pack* alone lists 28 extensions, and most of the small single-purpose utilities below came in with it.
- **Heavy language stacks you may not use:** Java (178 MB), PHP Tools plus IntelliPHP (about 164 MB together), Slang shaders (125 MB), and GitLab Workflow (196 MB). Each one is worth keeping only if you actually use it.
- A realistic clean-up removes **about 30–40 extensions** and **about 0.84 GB of leftovers**, and cuts the number of startup extensions roughly in half. Nothing below has been run. It's all for you to review.

---

## 1. Overview

| Item | Value |
|---|---|
| VS Code version | 1.151.1 (x64), `C:\Program Files\Microsoft VS Code\` |
| Active extensions (`code --list-extensions`) | **104** |
| Folders in `%USERPROFILE%\.vscode\extensions\` | **113** |
| Entries in `extensions.json` | 106 (the 104 active ones, plus GitHub Pull Requests 0.170.0 and 0.172.0) |
| `.obsolete` file | Present. It marks `redhat.vscode-xml-0.29.3`, `gitlab.gitlab-workflow-7.3.0` and `rangav.vscode-thunder-client-3.2.7` for removal |
| Total size of the extensions folder | **3,460.6 MB** |
| Size of the current active versions | about 2,621 MB |
| Leftover or stale folders | **9 folders, about 839.6 MB** |
| Cursor extensions (`%USERPROFILE%\.cursor\extensions\`) | 2 (`anysphere.remote-ssh`, `anysphere.remote-wsl`). Cursor doesn't mirror the VS Code set, so there's nothing to clean there |
| Profiles | None (default profile only) |

### Leftover and stale folders (safe disk clean-up, about 840 MB)

| Folder | What it is | Size | Status |
|---|---|---:|---|
| `.6c85fe45-abee-427b-b0bc-45265ff74ae1` | Twinny 4.2.7 (old) | 190.76 MB | Temp folder from an update, not registered |
| `gitlab.gitlab-workflow-7.3.0` | GitLab Workflow 7.3.0 (old) | 172.55 MB | Listed in `.obsolete` |
| `.b2ebb65b-3c51-4e22-97eb-db10807bfef8` | C/C++ 1.35.2 (old) | 163.84 MB | Temp folder from an update, not registered |
| `.2f04ad30-d65c-4b3e-bffd-1553037b1f1e` | C# Dev Kit 3.40.210 (old) | 150.46 MB | Temp folder from an update, not registered |
| `redhat.vscode-xml-0.29.3-win32-x64` | XML 0.29.3 (old) | 69.52 MB | Listed in `.obsolete` |
| `.a91c8eba-c282-4848-ba50-11c730dae4e0` | Pylance 2026.4.1 (same version as the current one) | 67.84 MB | Temp folder, not registered |
| `github.vscode-pull-request-github-0.170.0` | GitHub PRs 0.170.0 (old) | 9.12 MB | Still listed in `extensions.json` |
| `github.vscode-pull-request-github-0.172.0` | GitHub PRs 0.172.0 (old) | 9.14 MB | Still listed in `extensions.json` |
| `rangav.vscode-thunder-client-3.2.7` | Thunder Client 3.2.7 (old) | 6.42 MB | Listed in `.obsolete` |
| **Total** | | **839.6 MB** | |

These folders are normally cleared the next time VS Code starts after all its windows are closed. If they're still there after a full restart, they can be deleted by hand with VS Code closed. That's your call, and nothing has been touched.

### Largest active extensions

| Extension | Size |
|---|---:|
| C# (`ms-dotnettools.csharp`) | 312.5 MB |
| PowerShell | 300.9 MB |
| Twinny (AI completion) | 268.5 MB |
| C/C++ | 264.8 MB |
| GitLab Workflow | 196.5 MB |
| Language Support for Java | 177.8 MB |
| C# Dev Kit | 154.3 MB |
| Pylance | 141.9 MB |
| Slang | 124.7 MB |
| IntelliPHP | 100.2 MB |
| XML (Red Hat) | 96.6 MB |
| PHP Tools | 62.8 MB |

### Extensions that load at startup (29 active)

| Activation | Extensions |
|---|---|
| `*` (loads straight away) | Peacock, vscode-decompiler, TXT Syntax |
| `onStartupFinished` | Twinny, GitLens, GitHub Pull Requests, GitLab Workflow, Git Graph RS, Git Graph Libre, GitDoc, GistFS, CodeTour, Remote Containers, Remote WSL, .NET Install Tool, ESLint, EditorConfig, Project Manager, Better Todo Tree, Error Lens, vscode-icons, vscode-pets, CraftOS-PC, Pester Test, Better Align, Sort JSON, Color Info |

Language servers (C#, PowerShell, Pylance, C/C++, Java, PHP, Lua, XML, Slang) only start when you open a matching file or project. They're heavy in memory once running, but they don't slow down startup unless the workspace contains those files.

### Extension-related user settings (values only where harmless)

- `git.enableSmartCommit: true`, `git.autofetch: true`, `git.useEditorAsCommitInput: false`, `git.terminalGitEditor: false`
- `powershell.pester.codeLens: false`
- `vscode-pets.theme: "none"`
- `vsicons.dontShowNewVersionMessage: true`
- `git-graph-libre.telemetry.enabled: "disabled"` (good, keep telemetry off wherever you can)
- `editor.accessibilitySupport: "on"`, plus a block of `accessibility.signals.*` sound and announcement settings
- Leftover `apklab.*` path settings (apktool, smali LSP, jadx). APKLab itself isn't installed any more, only smalise is.
- `chat.tools.urls.autoApprove` includes `https://github.com/microsoft/vscode/wiki/*`
- No secrets or tokens were printed.

---

## 2. Duplicates and overlapping extensions

| Group | Installed | Keep | Drop or consider dropping | Why |
|---|---|---|---|---|
| **Git graph / history** | GitLens 19.8.0, Git Graph RS 1.0.33, Git Graph Libre 1.12.3, Git History 0.6.20 | **GitLens**, which already has a commit graph, file history and blame | **Git Graph Libre**, **Git History**. Keep Git Graph RS only if you like its graph more than GitLens's | All three do the same job as GitLens. Git Graph RS and Git Graph Libre both load at startup. |
| **Git hosting** | GitHub Pull Requests 0.188.0, GitLab Workflow 7.11.1, GitHub Projects 1.0.0 | GitHub Pull Requests (if you use GitHub PRs or issues in the editor) | **GitLab Workflow** unless you use GitLab. **GitHub Projects** is old (engine 1.53) | GitLab Workflow is 196 MB and loads at startup. |
| **Git automation** | GitDoc 0.2.3 | None, usually | **GitDoc** | It auto-commits and pushes on save and loads at startup. Built-in Git plus `git.autofetch` already covers syncing. |
| **Colour helpers** | Color Picker (anseki) 0.4.5, Color Info 0.7.2 | One at most | **Color Info**, and Color Picker if you rarely use it | VS Code has a built-in colour picker and colour decorators (`editor.colorDecorators: true`). |
| **Lua** | Lua (sumneko) 3.19.4, Lua (keyring) 0.0.9, ComputerCraft 1.1.2 | **Lua (sumneko)**, the Lua Language Server | **keyring.lua** | Two extensions both claim the `lua` language, which can clash over grammar and settings. |
| **C/C++ pack extras** | C/C++, C++ Extension Pack, C/C++ Themes, C++ DevTools, CMake Tools, Makefile Tools, LLDB DAP | C/C++, plus CMake Tools if you use CMake | **C/C++ Themes** (old UI themes), **C++ Extension Pack** (just a bundle), C++ DevTools if you don't use Copilot, Makefile Tools and LLDB DAP if unused | Packs and themes add clutter without adding features you don't already have. |
| **Markdown** | Markdown All in One, Markdown Checkbox, Markdown Preview GitHub Styles | Markdown All in One | Markdown Checkbox (task lists already render in the built-in preview and in All in One) | Small, but redundant. |
| **Run code or exe** | exe Runner, Batch Runner, Execoder | None, or one | exe Runner and Batch Runner can be replaced with tasks (see section 4). Execoder 0.0.1 looks abandoned | Tasks and the terminal do the same job. |
| **Remote** | Remote SSH, Remote SSH Edit, Remote WSL, Dev Containers, Remote Explorer, Remote Tunnels, Remote Development pack, Container Tools | The ones you actually connect with | **Remote Development pack** (just a bundle). Remote Tunnels if unused | Bundles add entries to the extension list but do nothing themselves. |
| **Python pack extras** | Python, Pylance, debugpy, Python Environments, Python Extension Pack, Python Indent, autoDocstring, Django, Jinja, Pygame snippets | Python, Pylance, debugpy, Python Environments | **Python Extension Pack** (just a bundle), Django unless you use Django | The pack also lists IntelliCode and Python Environment Manager, which aren't installed. |
| **PHP** | PHP Tools, IntelliPHP, Composer, PHP Profiler | All four, only if you do PHP | Otherwise all four (about 164 MB) | PHP Tools is a bundle that pulls in the other three. |
| **Jupyter** | Jupyter, Jupyter Keymap, Jupyter Renderers, Cell Tags, Slideshow | Jupyter and Renderers, if you use notebooks | Cell Tags and Slideshow if unused | Small, but they're clutter if you don't use notebooks. |
| **AI completion** | Twinny 4.3.28 | Your call | Twinny, if you don't use it | 268 MB and loads at startup. It runs local models, which fits your local-AI preference, but it's heavy if idle. |

---

## 3. Unwanted, obsolete, or now built into VS Code

| Extension | Issue | Suggestion |
|---|---|---|
| **Japanese Language Pack** (`ms-ceintl.vscode-language-pack-ja`) | Only matters if the display language is Japanese. It's also 1.148, older than VS Code 1.151 | Remove it unless you use the Japanese UI |
| **vscode-pets** | Novelty. Loads at startup and adds a view to the Explorer | Remove it, or keep it if you like the pets |
| **CraftOS-PC** | Loads at startup. Only useful for ComputerCraft | Remove it unless you play with CC |
| **TXT Syntax** (`xshrim.txt-syntax`) | Activates on `*`, so it loads straight away, just to highlight .txt and .log files | Remove it. Plain text doesn't need highlighting |
| **vscode-decompiler** | Activates on `*`. Version 0.1.0, 37 MB | Remove it unless you decompile regularly |
| **GitDoc** | Loads at startup and auto-commits | Remove it |
| **GistFS** | Loads at startup. The Live Share team (`vsls-contrib`) no longer maintains it actively | Remove it unless you use gists in the editor |
| **CodeTour** | Loads at startup, 23.5 MB, and is also largely unmaintained | Remove it unless you use tours |
| **GitHub Projects** (Pod212) | Old third-party extension (engine ^1.53) | Remove it |
| **Execoder** 0.0.1 | Tiny hobby extension, looks abandoned | Remove it |
| **Color Info**, **Markdown Checkbox**, **keyring.lua** | Built-in features or a better alternative already cover them | Remove them |
| **C/C++ Themes** | Old UI themes for cpptools | Remove it |
| **Extension packs**: PowerShell Extension Pack, Python Extension Pack, C++ Extension Pack, Remote Development pack | Packs are only bundles. Removing a pack does **not** remove what it installed, and reinstalling one brings the clutter back | Remove the pack entries, and don't reinstall the PowerShell pack |
| **Battlefield 1942, G-code, Smali, VBScript, AngelScript, GMod SDK, ComputerCraft, Inno Setup** | Niche language support | Keep only the ones you still use. Each is tiny and only loads for its own files, so they're low priority |
| **Peacock** | Activates on `*` | Keep it if you use window colours. It's small |

---

## 4. Extensions you could replace or build yourself

### 4a. Replace with built-in settings, snippets, tasks or keybindings

| Extension | Built-in replacement |
|---|---|
| **Color Info** / **Color Picker** | Built-in: `"editor.colorDecorators": true`. Click a colour swatch to open the picker. |
| **Markdown Checkbox** | Built-in preview already renders `- [ ]` task lists. |
| **gitignore** (templates) | Keep a `.gitignore` template in your snippets, or run `dotnet new gitignore` in .NET projects. |
| **Sort JSON** | No exact built-in, but it's a 20-line script. Or use the command line: `jq -S . file.json`. It also loads at startup. |
| **Toggle Quotes** | A keybinding that runs a tiny command, or a personal extension (see 4b). |
| **Paste Image** | VS Code pastes images into Markdown natively now (copy an image, then paste into a `.md` file). |
| **exe Runner** / **Batch Runner** | Use `.vscode/tasks.json`:<br>```json<br>{ "version": "2.0.0", "tasks": [<br>  { "label": "Run EXE", "type": "shell", "command": "${file}", "problemMatcher": [] },<br>  { "label": "Run BAT", "type": "shell", "command": "cmd.exe", "args": ["/c", "${file}"], "problemMatcher": [] }<br>]}<br>``` Then bind a key to `workbench.action.tasks.runTask`. |
| **Better Align** | Mostly cosmetic. A personal extension can do it (see 4b). |
| **Filter Line** | Built-in Search (Ctrl+Shift+F) with regex, or `Select > Select All Occurrences`. For output filtering, the terminal or `Select-String`. |
| **Project Manager** | Built-in **File > Open Recent**, or `.code-workspace` files pinned to the taskbar or Start. |
| **EditorConfig** | Mostly covered by workspace settings (`editor.insertSpaces`, `editor.tabSize`, `files.encoding`, `files.insertFinalNewline`, `files.trimTrailingWhitespace`). Only worth keeping if you share repos that use `.editorconfig`. |
| **Regex Preview** | Handy, but optional. The built-in search shows matches live. |
| **HTML5 boilerplate** / **CodeAssist snippets** / **Pygame snippets** | Your own snippets file: `File > Preferences > Configure Snippets`. For example:<br>```json<br>"HTML5 boilerplate": {<br>  "prefix": "html5",<br>  "body": ["<!DOCTYPE html>", "<html lang=\"en\">", "<head>", "  <meta charset=\"UTF-8\">", "  <title>${1:Title}</title>", "</head>", "<body>", "  $0", "</body>", "</html>"]<br>}<br>``` |
| **Zip Explorer** | Windows Explorer and 7-Zip open zips fine. Keep it only if you often peek inside zips from VS Code. |

### 4b. One personal "Sparks Toolkit" extension

A single small extension under your own publisher (`SkywereIndustries`, same as your `s8box-support`) could replace several of the tiny utilities. It would have no telemetry, load only when you run a command, and be fully under your control.

| Feature (replaces) | How it works | Effort |
|---|---|---|
| Toggle quotes (Toggle Quotes) | Get the selection or the string under the cursor, then cycle `"` → `'` → backtick and write it back with `editor.edit` | Very easy |
| Sort JSON keys (Sort JSON) | Parse the document or selection with `JSON.parse`, sort keys recursively, and write it back with `JSON.stringify(…, null, 2)` | Very easy |
| Align on `=` / `:` (Better Align) | Take the selected lines, find the alignment character, and pad with spaces | Easy |
| Filter lines (Filter Line) | Ask for a regex with `showInputBox`, then open the matching lines in a new untitled document | Easy |
| Run current file (exe Runner, Batch Runner) | Send `& "<file>"` to a terminal, or call a task | Very easy |
| Insert .gitignore template (gitignore) | Quick pick of templates stored inside the extension, written to the workspace root | Easy |
| Paste image to Markdown | Read the clipboard image (PowerShell `Get-Clipboard -Format Image`), save it next to the file, and insert `![](…)` | Medium (needs PowerShell for the clipboard) |
| Colour info | Skip this one, the built-in colour decorators already cover it | n/a |

Suggested `package.json` skeleton (commands only, so nothing loads at startup):

```json
{
  "name": "sparks-toolkit",
  "publisher": "SkywereIndustries",
  "engines": { "vscode": "^1.90.0" },
  "activationEvents": [
    "onCommand:sparks.toggleQuotes",
    "onCommand:sparks.sortJson",
    "onCommand:sparks.align",
    "onCommand:sparks.filterLines",
    "onCommand:sparks.runFile",
    "onCommand:sparks.addGitignore"
  ],
  "contributes": {
    "commands": [
      { "command": "sparks.toggleQuotes", "title": "Sparks: Toggle Quotes" },
      { "command": "sparks.sortJson", "title": "Sparks: Sort JSON Keys" },
      { "command": "sparks.align", "title": "Sparks: Align Selection" },
      { "command": "sparks.filterLines", "title": "Sparks: Filter Lines" },
      { "command": "sparks.runFile", "title": "Sparks: Run Current File" },
      { "command": "sparks.addGitignore", "title": "Sparks: Add .gitignore" }
    ]
  },
  "main": "./extension.js"
}
```

Package it with `npx @vscode/vsce package` and install it with `code --install-extension sparks-toolkit-0.0.1.vsix`. That one extension could replace up to **8 small extensions**: Toggle Quotes, Sort JSON, Better Align, Filter Line, exe Runner, Batch Runner, gitignore, and Paste Image.

These small utilities aren't the main cause of slowdown, though. Most are tiny. The bigger wins are the startup Git tools, the heavy unused language stacks, Twinny, and the 840 MB of leftovers.

---

## 5. Recommended keep list

| Area | Keep |
|---|---|
| C# / .NET / S&box | C#, C# Dev Kit, .NET Install Tool, **s8box-support** (your own) |
| S&box / Source 2 assets | VDF (Valve KV), AngelScript if you use it |
| Python / Blender | Python, Pylance, debugpy, Python Environments, Jupyter (if you use notebooks) |
| PowerShell | PowerShell, Pester Test (only if you write Pester tests), Inline Values (tiny) |
| C/C++ | C/C++, CMake Tools (if used) |
| Web / JS | ESLint, Firefox Debugger (if used), Thunder Client (if used) |
| Data / config | XML, YAML, JSON (built-in), Hex Editor, EditorConfig (if shared repos use it) |
| Git / GitHub | **GitLens**, GitHub Pull Requests |
| Remote | Remote SSH, Remote WSL, Dev Containers (whichever you use) |
| UI / quality of life | vscode-icons, Error Lens, Markdown All in One, Better Todo Tree (optional), Peacock (optional) |
| Local AI | Twinny (optional, if you use it) |
| Lua | Lua (sumneko) |

---

## 6. Uninstall commands for review (nothing has been run)

> Review these before running anything. Close and reopen VS Code afterwards. Extensions installed as dependencies of others may show a warning, which is fine.

### A. High-impact performance wins
```powershell
code --uninstall-extension gitlab.gitlab-workflow          # 196 MB, startup; only if you don't use GitLab
code --uninstall-extension rjmacarthy.twinny               # 268 MB, startup; only if you don't use local AI completion
code --uninstall-extension vsls-contrib.gitdoc             # startup, auto-commit
code --uninstall-extension tonybaloney.vscode-pets         # startup, novelty
code --uninstall-extension jackmacwindows.craftos-pc       # startup
code --uninstall-extension xshrim.txt-syntax               # activates on *
code --uninstall-extension tintinweb.vscode-decompiler     # activates on *, 37 MB
code --uninstall-extension redhat.java                     # 178 MB; only if you don't do Java
code --uninstall-extension vscjava.vscode-java-debug       # Java debugger; only if you don't do Java
code --uninstall-extension devsense.phptools-vscode        # PHP bundle, about 164 MB with its parts; only if you don't do PHP
code --uninstall-extension devsense.intelli-php-vscode
code --uninstall-extension devsense.composer-php-vscode
code --uninstall-extension devsense.profiler-php-vscode
code --uninstall-extension shader-slang.slang-language-extension   # 125 MB; only if you don't write Slang shaders
```

### B. Duplicates
```powershell
code --uninstall-extension plohnensoftware.git-graph-libre
code --uninstall-extension donjayamanne.githistory
code --uninstall-extension neophack.git-graph-rs           # optional, if GitLens's graph is enough
code --uninstall-extension keyring.lua                     # duplicate Lua grammar
code --uninstall-extension bierner.color-info
code --uninstall-extension bierner.markdown-checkbox
code --uninstall-extension ms-vscode.cpptools-themes
code --uninstall-extension pod212.vscode-github-projects
```

### C. Clutter and bundles
```powershell
code --uninstall-extension ms-ceintl.vscode-language-pack-ja   # unless you use the Japanese UI
code --uninstall-extension justin-grote.powershell-extension-pack
code --uninstall-extension donjayamanne.python-extension-pack
code --uninstall-extension ms-vscode.cpptools-extension-pack
code --uninstall-extension ms-vscode-remote.vscode-remote-extensionpack
code --uninstall-extension vsls-contrib.gistfs
code --uninstall-extension vsls-contrib.codetour
code --uninstall-extension mazycrazy.execoder
code --uninstall-extension batisteo.vscode-django             # unless you use Django
code --uninstall-extension ms-toolsai.vscode-jupyter-cell-tags # unless you use notebooks
code --uninstall-extension ms-toolsai.vscode-jupyter-slideshow
```

### D. Optional DIY replacements (built-in features or a Sparks Toolkit)
```powershell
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

### E. Leftover folders (about 840 MB)
Fully close VS Code (all windows), start it again, and check whether the 9 leftover folders from section 1 have gone. If any remain, they can be deleted by hand with VS Code closed, but only once you're happy to.

---

## Appendix: full folder inventory (113 folders)

| Folder | Version | Size (MB) | Registered |
|---|---|---:|---|
| `.2f04ad30-d65c-4b3e-bffd-1553037b1f1e` | 3.40.210 | 150.46 | **no (leftover)** |
| `.6c85fe45-abee-427b-b0bc-45265ff74ae1` | 4.2.7 | 190.76 | **no (leftover)** |
| `.a91c8eba-c282-4848-ba50-11c730dae4e0` | 2026.4.1 | 67.84 | **no (leftover)** |
| `.b2ebb65b-3c51-4e22-97eb-db10807bfef8` | 1.35.2 | 163.84 | **no (leftover)** |
| `alefragnani.project-manager-13.2.0` | 13.2.0 | 2.89 | yes |
| `angelocarazzai.vscode-bf1942-1.0.1` | 1.0.1 | 0.14 | yes |
| `anseki.vscode-color-0.4.5` | 0.4.5 | 0.64 | yes |
| `badgercode.gmod-sdk-0.2.1` | 0.2.1 | 0.84 | yes |
| `batisteo.vscode-django-1.19.0` | 1.19.0 | 0.68 | yes |
| `bierner.color-info-0.7.2` | 0.7.2 | 0.21 | yes |
| `bierner.markdown-checkbox-0.4.0` | 0.4.0 | 0.22 | yes |
| `bierner.markdown-preview-github-styles-2.2.0` | 2.2.0 | 0.44 | yes |
| `brandonfowler.exe-runner-1.2.1` | 1.2.1 | 0.1 | yes |
| `britesnow.vscode-toggle-quotes-0.3.6` | 0.3.6 | 0.09 | yes |
| `chouzz.vscode-better-align-2.0.0` | 2.0.0 | 0.52 | yes |
| `chouzz.vscode-innosetup-1.13.0` | 1.13.0 | 0.53 | yes |
| `codezombiech.gitignore-0.10.0` | 0.10.0 | 0.04 | yes |
| `darfka.vbscript-1.0.4` | 1.0.4 | 0.02 | yes |
| `dbaeumer.vscode-eslint-3.0.34` | 3.0.34 | 0.88 | yes |
| `devsense.composer-php-vscode-1.76.19664` | 1.76.19664 | 0.54 | yes |
| `devsense.intelli-php-vscode-0.12.17700-win32-x64` | 0.12.17700 | 100.15 | yes |
| `devsense.phptools-vscode-1.76.19664-win32-x64` | 1.76.19664 | 62.75 | yes |
| `devsense.profiler-php-vscode-1.76.19664` | 1.76.19664 | 0.52 | yes |
| `donjayamanne.githistory-0.6.20` | 0.6.20 | 1.79 | yes |
| `donjayamanne.python-extension-pack-1.7.0` | 1.7.0 | 0.05 | yes |
| `eamodio.gitlens-19.8.0` | 19.8.0 | 21.38 | yes |
| `editorconfig.editorconfig-0.18.2` | 0.18.2 | 0.67 | yes |
| `everettjf.filter-line-3.0.0` | 3.0.0 | 0.08 | yes |
| `fanaticpythoner.better-todo-tree-1.3.4-win32-x64` | 1.3.4 | 7.22 | yes |
| `firefox-devtools.vscode-firefox-debug-2.15.0` | 2.15.0 | 0.68 | yes |
| `geekidos.vdf-0.0.7` | 0.0.7 | 0.11 | yes |
| `github.vscode-pull-request-github-0.170.0` | 0.170.0 | 9.12 | listed, but old version (leftover) |
| `github.vscode-pull-request-github-0.172.0` | 0.172.0 | 9.14 | listed, but old version (leftover) |
| `github.vscode-pull-request-github-0.188.0` | 0.188.0 | 9.56 | yes |
| `gitlab.gitlab-workflow-7.11.1` | 7.11.1 | 196.47 | yes |
| `gitlab.gitlab-workflow-7.3.0` | 7.3.0 | 172.55 | **no (leftover)** |
| `jackmacwindows.craftos-pc-1.2.3` | 1.2.3 | 2.06 | yes |
| `jackmacwindows.vscode-computercraft-1.1.2` | 1.1.2 | 0.21 | yes |
| `johnpapa.vscode-peacock-4.5.1` | 4.5.1 | 0.21 | yes |
| `justin-grote.github-actions-enhanced-2026.3.1` | 2026.3.1 | 2.2 | yes |
| `justin-grote.powershell-extension-pack-0.2.0` | 0.2.0 | 0.4 | yes |
| `kevinrose.vsc-python-indent-1.21.0` | 1.21.0 | 2.06 | yes |
| `keyring.lua-0.0.9` | 0.0.9 | 0.1 | yes |
| `llvm-vs-code-extensions.lldb-dap-0.4.1` | 0.4.1 | 1.24 | yes |
| `louiswt.regexp-preview-0.1.5` | 0.1.5 | 0.33 | yes |
| `loyieking.smalise-0.0.12` | 0.0.12 | 1.2 | yes |
| `mazycrazy.execoder-0.0.1` | 0.0.1 | 0.04 | yes |
| `ml.nc-gcode-0.13.0` | 0.13.0 | 0.02 | yes |
| `ms-azuretools.vscode-containers-2.5.3` | 2.5.3 | 4.09 | yes |
| `ms-ceintl.vscode-language-pack-ja-1.148.2026121910` | 1.148.2026121910 | 4.35 | yes |
| `ms-dotnettools.csdevkit-11.12.10-win32-x64` | 11.12.10 | 154.32 | yes |
| `ms-dotnettools.csharp-11.10.7-win32-x64` | 11.10.7 | 312.52 | yes |
| `ms-dotnettools.vscode-dotnet-runtime-3.2.0` | 3.2.0 | 5.78 | yes |
| `ms-python.debugpy-2026.6.0-win32-x64` | 2026.6.0 | 35.17 | yes |
| `ms-python.python-2026.14.0-win32-x64` | 2026.14.0 | 30.03 | yes |
| `ms-python.vscode-pylance-2026.4.1` | 2026.4.1 | 141.85 | yes |
| `ms-python.vscode-python-envs-1.46.0-win32-x64` | 1.46.0 | 4.67 | yes |
| `ms-toolsai.jupyter-2025.9.1-win32-x64` | 2025.9.1 | 17.18 | yes |
| `ms-toolsai.jupyter-keymap-1.1.2` | 1.1.2 | 0.09 | yes |
| `ms-toolsai.jupyter-renderers-1.3.0` | 1.3.0 | 24.17 | yes |
| `ms-toolsai.vscode-jupyter-cell-tags-0.1.9` | 0.1.9 | 0.45 | yes |
| `ms-toolsai.vscode-jupyter-slideshow-0.1.6` | 0.1.6 | 0.42 | yes |
| `ms-vscode-remote.remote-containers-0.491.0` | 0.491.0 | 7.02 | yes |
| `ms-vscode-remote.remote-ssh-0.128.0` | 0.128.0 | 2.69 | yes |
| `ms-vscode-remote.remote-ssh-edit-0.87.0` | 0.87.0 | 0.08 | yes |
| `ms-vscode-remote.remote-wsl-1.104.7` | 1.104.7 | 2.59 | yes |
| `ms-vscode-remote.vscode-remote-extensionpack-0.26.0` | 0.26.0 | 0.04 | yes |
| `ms-vscode.cmake-tools-1.25.10` | 1.25.10 | 26.53 | yes |
| `ms-vscode.cpp-devtools-0.9.3` | 0.9.3 | 0.56 | yes |
| `ms-vscode.cpptools-1.36.0-win32-x64` | 1.36.0 | 264.77 | yes |
| `ms-vscode.cpptools-extension-pack-1.5.1` | 1.5.1 | 0.01 | yes |
| `ms-vscode.cpptools-themes-2.0.0` | 2.0.0 | 0.29 | yes |
| `ms-vscode.hexeditor-1.12.0` | 1.12.0 | 1.09 | yes |
| `ms-vscode.makefile-tools-0.12.17` | 0.12.17 | 2.06 | yes |
| `ms-vscode.powershell-2025.4.0` | 2025.4.0 | 300.93 | yes |
| `ms-vscode.remote-explorer-0.5.0` | 0.5.0 | 0.1 | yes |
| `ms-vscode.remote-server-1.5.4` | 1.5.4 | 4.25 | yes |
| `mushan.vscode-paste-image-1.0.4` | 1.0.4 | 2.83 | yes |
| `neophack.git-graph-rs-1.0.33-win32-x64` | 1.0.33 | 11.52 | yes |
| `nilssoderman.batch-runner-1.4.0` | 1.4.0 | 0.02 | yes (pinned) |
| `njpwerner.autodocstring-0.6.1` | 0.6.1 | 0.63 | yes (pinned) |
| `omer.codeassistsnippets-0.0.9` | 0.0.9 | 0.51 | yes (pinned) |
| `plohnensoftware.git-graph-libre-1.12.3` | 1.12.3 | 8.09 | yes |
| `pod212.vscode-github-projects-1.0.0` | 1.0.0 | 9.88 | yes (pinned) |
| `pspester.pester-test-2023.7.7` | 2023.7.7 | 0.1 | yes (pinned) |
| `rangav.vscode-thunder-client-3.2.7` | 3.2.7 | 6.42 | **no (leftover)** |
| `rangav.vscode-thunder-client-3.3.0` | 3.3.0 | 6.43 | yes |
| `redhat.java-1.59.0-win32-x64` | 1.59.0 | 177.76 | yes (pinned) |
| `redhat.vscode-commons-0.0.6` | 0.0.6 | 0.26 | yes (pinned) |
| `redhat.vscode-xml-0.29.3-win32-x64` | 0.29.3 | 69.52 | **no (leftover)** |
| `redhat.vscode-xml-0.31.0-win32-x64` | 0.31.0 | 96.55 | yes |
| `redhat.vscode-yaml-2.0.0` | 2.0.0 | 4.04 | yes (pinned) |
| `renesackers.angelscript-1.0.3` | 1.0.3 | 0.06 | yes (pinned) |
| `rjmacarthy.twinny-4.3.28-win32-x64` | 4.3.28 | 268.52 | yes |
| `shader-slang.slang-language-extension-2.0.10-win32-x64` | 2.0.10 | 124.73 | yes |
| `sidthesloth.html5-boilerplate-1.1.1` | 1.1.1 | 1.38 | yes |
| `skywereindustries.s8box-support-0.1.9` | 0.1.9 | 0.19 | yes |
| `slevesque.vscode-zipexplorer-0.3.1` | 0.3.1 | 0.47 | yes |
| `sumneko.lua-3.19.4-win32-x64` | 3.19.4 | 42.59 | yes |
| `thinker.sort-json-20.1.0` | 20.1.0 | 0.33 | yes |
| `tintinweb.vscode-decompiler-0.1.0` | 0.1.0 | 36.97 | yes |
| `tonybaloney.vscode-pets-1.37.0` | 1.37.0 | 16.13 | yes |
| `tushortz.pygame-snippets-0.0.1` | 0.0.1 | 0.37 | yes |
| `tylerleonhardt.vscode-inline-values-powershell-0.0.7` | 0.0.7 | 0.04 | yes |
| `usernamehw.errorlens-3.30.0` | 3.30.0 | 0.19 | yes |
| `vscjava.vscode-java-debug-0.60.1` | 0.60.1 | 3.91 | yes |
| `vscode-icons-team.vscode-icons-13.0.0` | 13.0.0 | 6.83 | yes |
| `vsls-contrib.codetour-0.0.61` | 0.0.61 | 23.5 | yes |
| `vsls-contrib.gistfs-0.9.6` | 0.9.6 | 2.7 | yes |
| `vsls-contrib.gitdoc-0.2.3` | 0.2.3 | 2.5 | yes |
| `wholroyd.jinja-0.0.10` | 0.0.10 | 0.09 | yes |
| `xshrim.txt-syntax-0.2.4` | 0.2.4 | 0.1 | yes |
| `yzhang.markdown-all-in-one-3.6.3` | 3.6.3 | 2.37 | yes |

*Pinned status was only captured for folders from nilssoderman onwards.*

