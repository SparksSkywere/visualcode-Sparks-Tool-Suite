# Sparks Tool Suite

Small, lazy-loaded VS Code utilities. The extension stays unloaded until you run a `Sparks:` command. Snippets and Markdown preview CSS are static contributions and do not activate it. Opening Python, HTML, Markdown, or a zip file does not load the extension. No telemetry, no network calls.

Publisher: `SkywereIndustries` (same as S&box Support).

Source: [https://github.com/SparksSkywere/visualcode-Sparks-Tool-Suite](https://github.com/SparksSkywere/visualcode-Sparks-Tool-Suite)

## Install

From a downloaded VSIX:

```powershell
code --install-extension sparks-tool-suite-1.0.0.vsix
```

Or in VS Code: **Extensions** → **...** → **Install from VSIX...**

## Commands

| Command | Keybinding | What it does |
|---|---|---|
| Sparks: Toggle Quotes | `Ctrl+Shift+'` | Cycles `"` → `'` → `` ` `` |
| Sparks: Sort JSON Keys | | Sorts object keys recursively |
| Sparks: Format JSON / Minify JSON | | Pretty-print or compact JSON/JSONC |
| Sparks: Align Selection | | Aligns on `=`, `:`, `=>` or `,` |
| Sparks: Filter Lines | | Keep or remove matching lines |
| Sparks: Regex Preview | | Lists matches in the current file |
| Sparks: Run Current File | `Ctrl+Alt+R` | Runs `.exe`, `.bat`/`.cmd`, `.ps1` or `.py` |
| Sparks: Add .gitignore | | Writes bundled templates |
| Sparks: Paste Image into Markdown | | Saves a Windows clipboard image |
| Sparks: Copy Relative / Absolute Path, File Name | | Clipboard helpers |
| Sparks: Trim Trailing Whitespace | | Strips trailing spaces and tabs |
| Sparks: Sort / Unique / Reverse Lines | | Line utilities |
| Sparks: Base64 / URL encode and decode | | Selection transforms |
| Sparks: To Upper / Lower Case | | Selection transforms |
| Sparks: Insert UUID | | Inserts a random UUID |
| Sparks: Toggle Markdown Checkbox | | Toggles `- [ ]` / `- [x]` |
| Sparks: List / Extract Zip | | Right-click a `.zip` in the Explorer |

## Snippets

Static snippet files, available without activating the extension:

- HTML5 boilerplate (`html5`)
- CodeAssist snippets for C, C++, bash, HTML, JavaScript, Vue, Pug, and Python
- Pygame snippets

## Settings

- `sparks.align.characters`
- `sparks.pasteImage.folder`
- `sparks.runFile.terminalName`

## License

GPL-3.0-only. See `LICENSE`. Bundled CodeAssist and Pygame snippets are MIT; see `THIRD_PARTY_NOTICES.md`.

## Develop

```powershell
cd sparks-tool-suite
npm install
npm run build
npx tsc --noEmit
```

## Package

```powershell
.\build.ps1
```

The `.vsix` is written to `Dist/`. Built packages are not committed.
