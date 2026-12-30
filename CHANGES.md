# VS Code and Sparks Tool Suite — What Has Changed

*Written Wednesday 30 December 2026, around 12:50 UK time. Compared with `AUDIT.md` and `PLAN.md` from Sunday 20 December 2026, and with the 30 December speed check taken when the suite was still 0.1.0.*

This page is a current rundown. Nothing in it uninstalls or deletes anything.

---

## TL;DR

- VS Code is much leaner than on 20 December. Active extensions went from **104 to 68**. The extensions folder went from **113 folders / 3,460.6 MB** to **68 folders / 1,967.6 MB**.
- The original **840 MB of leftover folders is gone**. Active extensions and folders now match: **68 = 68**.
- User extensions that load at startup went from **29 to 15**. GitLab Workflow, Twinny, GitDoc, and the old utility pile are no longer part of that list.
- **Sparks Tool Suite 0.2.3** is installed. It is **0.60 MB**, activates only on `Sparks:` commands, and did **not** activate during a cold boot of the TLOF C# workspace.
- A live boot of `D:\TLOF\Source2\tlof\Code` reached eager startup extensions in **6.5 seconds**. The suite added no JS load to that boot.
- The remaining startup cost is other extensions, plus C# because that workspace contains `tlof.csproj`.

---

## 1. Then and now

| Item | 20 Dec audit | 30 Dec, suite 0.1.0 | 30 Dec now |
|---|---:|---:|---:|
| Active extensions | 104 | 74 | **68** |
| Folders in `%USERPROFILE%\.vscode\extensions` | 113 | more than the active set | **68** |
| Extensions folder size | 3,460.6 MB | 2,199.7 MB | **1,967.6 MB** |
| Leftover / stale folders | 9 folders, 839.6 MB | 6 folders, 34.1 MB | **0 folders on disk** |
| User extensions that load at startup | 29 | 16 | **15** |
| Sparks Tool Suite | not built | 0.1.0, 0.06 MB | **0.2.3, 0.60 MB** |

VS Code is still **1.151.1**. Publisher for the suite is `SkywereIndustries`, same as S&box Support.

`.obsolete` still lists the old suite folders `0.2.0`, `0.2.1`, and `0.2.2`. Those folders are already gone from disk. VS Code can drop the leftover markers on a later cleanup pass.

---

## 2. What was built

Sparks Tool Suite started as the personal utility extension in `PLAN.md` Section 2, then grew into one lazy-loaded pack for the small editor tools.

| Version | What landed |
|---|---|
| **0.1.0** | First install. Toggle quotes, sort JSON, align, filter lines, run current file, add `.gitignore`, paste image, copy relative path, trim trailing whitespace, HTML5 snippet. |
| **0.2.0** | Merged CodeAssist snippets, Pygame snippets, regex preview, zip list/extract, and GitHub-like Markdown preview CSS. Added JSON format/minify, line tools, Base64, URL, case, UUID, extra path copies, and Markdown checkbox toggle. |
| **0.2.1** | Lineart wolf-nose icon. Activation stayed command-only after the merge. |
| **0.2.2** | Icon simplified: muzzle outline removed, wolf nose and glasses kept. |
| **0.2.3** | Smile restored under the nose. Muzzle outline stayed off. **This is the installed version.** |

### How it stays lazy

- Every activation event is `onCommand:...`.
- Snippets and Markdown preview CSS are static contributions. Opening Python, HTML, Markdown, or a zip does not load the extension.
- `activate()` only registers commands. Each feature module initialises on first use.
- No telemetry and no network calls.

On the 30 December TLOF boot, the extension host log never activated `SkywereIndustries.sparks-tool-suite`. VS Code did scan the snippet contributions and logged four warnings that `vue` / `vue-html` are unknown languages. That is a static scan warning, not extension startup.

### Commands now in the suite

Toggle Quotes (`Ctrl+Shift+'`), Sort JSON Keys, Format JSON, Minify JSON, Align Selection, Filter Lines keep/remove, Regex Preview, Run Current File (`Ctrl+Alt+R`), Add `.gitignore`, Paste Image into Markdown, Copy Relative / Absolute Path, Copy File Name, Trim Trailing Whitespace, Sort / Unique / Reverse Lines, Base64 and URL encode/decode, Upper / Lower Case, Insert UUID, Toggle Markdown Checkbox, List Zip Contents, Extract Zip, Extract Zip Here.

Zip commands also appear on a `.zip` right-click in the Explorer. Regex Preview appears on an editor selection.

---

## 3. Extensions replaced by the suite

These are gone from the active list. Their jobs now live in Sparks Tool Suite.

| Former extension | ID | Replaced by |
|---|---|---|
| Toggle Quotes | `britesnow.vscode-toggle-quotes` | `sparks.toggleQuotes` |
| Sort JSON | `thinker.sort-json` | `sparks.sortJson` |
| Better Align | `chouzz.vscode-better-align` | `sparks.align` |
| Filter Line | `everettjf.filter-line` | `sparks.filterLines` |
| exe Runner | `brandonfowler.exe-runner` | `sparks.runFile` |
| Batch Runner | `nilssoderman.batch-runner` | `sparks.runFile` |
| gitignore | `codezombiech.gitignore` | `sparks.addGitignore` |
| Paste Image | `mushan.vscode-paste-image` | `sparks.pasteImage` |
| HTML5 Boilerplate | `sidthesloth.html5-boilerplate` | `html5` snippet |
| CodeAssist Snippets | `omer.codeassistsnippets` | bundled snippets |
| Pygame Snippets | `tushortz.pygame-snippets` | bundled snippets |
| Regex Preview | `louiswt.regexp-preview` | `sparks.regexPreview` |
| Zip Explorer | `slevesque.vscode-zipexplorer` | zip list / extract commands |
| Markdown Preview GitHub Styles | `bierner.markdown-preview-github-styles` | `media/markdown-preview.css` |

Sort JSON and Better Align were startup loaders. Removing them took two of the original 29 startup extensions with them.

---

## 4. Other extensions removed since 20 December

These left the active list through the cleanup and your own later uninstalls. They are not part of the suite.

| Extension | ID | Why it mattered |
|---|---|---|
| Twinny | `rjmacarthy.twinny` | 268 MB, loaded at startup |
| GitLab Workflow | `gitlab.gitlab-workflow` | 196 MB, loaded at startup |
| Slang | `shader-slang.slang-language-extension` | 125 MB |
| GitDoc | `vsls-contrib.gitdoc` | startup loader, auto-commit |
| Git Graph Libre | `plohnensoftware.git-graph-libre` | duplicate Git graph, startup |
| Git History | `donjayamanne.githistory` | duplicate Git history |
| CodeTour | `vsls-contrib.codetour` | 23.5 MB, startup |
| Better Todo Tree | `fanaticpythoner.better-todo-tree` | startup |
| Project Manager | `alefragnani.project-manager` | startup |
| Peacock | `johnpapa.vscode-peacock` | activated on `*` |
| TXT Syntax | `xshrim.txt-syntax` | activated on `*` |
| Color Info | `bierner.color-info` | startup; built-in colour decorators cover it |
| Color Picker | `anseki.vscode-color` | built-in colour picker covers it |
| Markdown Checkbox | `bierner.markdown-checkbox` | built-in preview covers it |
| Lua (keyring) | `keyring.lua` | clashed with sumneko.lua |
| GitHub Projects | `pod212.vscode-github-projects` | old third-party extension |
| C/C++ Themes | `ms-vscode.cpptools-themes` | old themes |
| Execoder | `mazycrazy.execoder` | abandoned |
| PowerShell Extension Pack | `justin-grote.powershell-extension-pack` | bundle only |
| Python Extension Pack | `donjayamanne.python-extension-pack` | bundle only |
| C++ Extension Pack | `ms-vscode.cpptools-extension-pack` | bundle only |
| Remote Development pack | `ms-vscode-remote.vscode-remote-extensionpack` | bundle only |
| AngelScript | `renesackers.angelscript` | unused language pack |

The original leftover folders from the 20 December audit were also cleared, including old GitLab, XML, Thunder Client, Twinny, C/C++, C# Dev Kit, and Pylance folders. The later uninstalled leftovers from the 0.1.0 speed check, such as CodeTour and Better Todo Tree, are gone too.

---

## 5. Boot check on 30 December

Cold start of VS Code 1.151.1 on the TLOF C# workspace, with `todo.md` restored. That folder has 480 files, 378 `.cs` files, and `tlof.csproj`, so this is a realistic heavy boot rather than an empty window.

| Stage | Time from process start |
|---|---|
| Extension host started | **1.8 s** |
| Eager / startup extensions finished | **6.5 s** |
| GitLens finished activating | **240 ms** of its own work |
| C# Dev Kit finished activating | **1.9 s** of its own work |
| PowerShell language server ready | about **3 s**, started because Pester loads at startup |
| Last startup extension (Pester Test) | **10.9 s** |

Settled VS Code process-tree memory was about **3.4 GB**, including the C# language server, C# Dev Kit, PowerShell editor services, and the extension host. That is the expected cost of opening this C# project.

Sparks Tool Suite stayed unloaded for the whole boot.

### User extensions that still load at startup (15)

| Extension | When | Disk | Note |
|---|---|---:|---|
| vscode-decompiler | `*` | 36.97 MB | Loads immediately |
| GitLens | `onStartupFinished` | 21.38 MB | Kept Git all-rounder |
| vscode-pets | `onStartupFinished` | 16.13 MB | Novelty |
| Git Graph RS | `onStartupFinished` | 12.33 MB | Overlaps GitLens graph |
| GitHub Pull Requests | `onStartupFinished` | 9.56 MB | Keep if you use GitHub PRs |
| Dev Containers | `onStartupFinished` | 7.02 MB | Keep if you use containers |
| vscode-icons | `onStartupFinished` | 6.83 MB | UI |
| .NET Install Tool | `onStartupFinished` | 5.78 MB | C# / S&box |
| GistFS | `onStartupFinished` | 2.70 MB | Also threw document-link errors during boot |
| Remote WSL | `onStartupFinished` | 2.59 MB | Keep if you use WSL |
| CraftOS-PC | `onStartupFinished` | 2.06 MB | ComputerCraft only |
| ESLint | `onStartupFinished` | 0.88 MB | JS / TS |
| EditorConfig | `onStartupFinished` | 0.67 MB | Shared `.editorconfig` files |
| Error Lens | `onStartupFinished` | 0.19 MB | UI |
| Pester Test | `onStartupFinished` | 0.10 MB | Also starts the PowerShell language server |

C# and C# Dev Kit also start in this workspace because `tlof.csproj` is present. That is project load, not suite load.

---

## 6. Still installed, only costs when used

These stayed because they are language or tool stacks, not the small utilities the suite replaced.

| Stack | Disk | When it matters |
|---|---:|---|
| C#, C# Dev Kit, .NET Install Tool | about 473 MB | S&box / .NET work |
| PowerShell | 301 MB | PowerShell files, or whenever Pester starts it |
| C/C++ | 265 MB | C / C++ files |
| Java + Java debugger | about 182 MB | Java projects |
| PHP Tools, IntelliPHP, Composer, Profiler | about 164 MB | PHP / `composer.json` |
| Python, Pylance, debugpy, environments | about 212 MB | Python files |
| Japanese Language Pack | about 4 MB | Japanese UI. The current display language is English |

---

## 7. Still open

These are notes, not actions taken.

- The release VSIX is built locally and is not stored in the Git repository.
- Source lives at [https://github.com/SparksSkywere/visualcode-Sparks-Tool-Suite](https://github.com/SparksSkywere/visualcode-Sparks-Tool-Suite). Marketplace publishing still needs a Personal Access Token for publisher `SkywereIndustries`.
- If you want another startup cut, the remaining always-on extras are vscode-decompiler, vscode-pets, CraftOS-PC, GistFS, Git Graph RS, and Pester starting PowerShell on every window. Keep any of those you actually use.
- Java and PHP are still installed. They do not slow a blank window, and they will load if you open those projects.

---

## Appendix: all 68 active extensions now

`angelocarazzai.vscode-bf1942`, `badgercode.gmod-sdk`, `batisteo.vscode-django`, `chouzz.vscode-innosetup`, `darfka.vbscript`, `dbaeumer.vscode-eslint`, `devsense.composer-php-vscode`, `devsense.intelli-php-vscode`, `devsense.phptools-vscode`, `devsense.profiler-php-vscode`, `eamodio.gitlens`, `editorconfig.editorconfig`, `firefox-devtools.vscode-firefox-debug`, `geekidos.vdf`, `github.vscode-pull-request-github`, `jackmacwindows.craftos-pc`, `jackmacwindows.vscode-computercraft`, `justin-grote.github-actions-enhanced`, `kevinrose.vsc-python-indent`, `llvm-vs-code-extensions.lldb-dap`, `loyieking.smalise`, `ml.nc-gcode`, `ms-azuretools.vscode-containers`, `ms-ceintl.vscode-language-pack-ja`, `ms-dotnettools.csdevkit`, `ms-dotnettools.csharp`, `ms-dotnettools.vscode-dotnet-runtime`, `ms-python.debugpy`, `ms-python.python`, `ms-python.vscode-pylance`, `ms-python.vscode-python-envs`, `ms-toolsai.jupyter`, `ms-toolsai.jupyter-keymap`, `ms-toolsai.jupyter-renderers`, `ms-toolsai.vscode-jupyter-cell-tags`, `ms-toolsai.vscode-jupyter-slideshow`, `ms-vscode-remote.remote-containers`, `ms-vscode-remote.remote-ssh`, `ms-vscode-remote.remote-ssh-edit`, `ms-vscode-remote.remote-wsl`, `ms-vscode.cmake-tools`, `ms-vscode.cpp-devtools`, `ms-vscode.cpptools`, `ms-vscode.hexeditor`, `ms-vscode.makefile-tools`, `ms-vscode.powershell`, `ms-vscode.remote-explorer`, `ms-vscode.remote-server`, `neophack.git-graph-rs`, `njpwerner.autodocstring`, `pspester.pester-test`, `rangav.vscode-thunder-client`, `redhat.java`, `redhat.vscode-commons`, `redhat.vscode-xml`, `redhat.vscode-yaml`, `skywereindustries.s8box-support`, `skywereindustries.sparks-tool-suite`, `sumneko.lua`, `tintinweb.vscode-decompiler`, `tonybaloney.vscode-pets`, `tylerleonhardt.vscode-inline-values-powershell`, `usernamehw.errorlens`, `vscjava.vscode-java-debug`, `vscode-icons-team.vscode-icons`, `vsls-contrib.gistfs`, `wholroyd.jinja`, `yzhang.markdown-all-in-one`
