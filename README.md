# Sparks Tool Suite

Visual Studio Code utilities for everyday editing. The extension stays unloaded until you run a `Sparks:` command. Snippets and Markdown preview CSS are static contributions and do not activate it. No telemetry, no network calls.

Publisher: `SkywereIndustries` (same as [S&box Support](https://github.com/SparksSkywere/visualcode-S8box-extension)).

The extension source lives in [`sparks-tool-suite/`](sparks-tool-suite/). That folder has its own [README](sparks-tool-suite/README.md), [changelog](sparks-tool-suite/CHANGELOG.md), and [license](sparks-tool-suite/LICENSE).

## Layout

| Path | What it is |
|---|---|
| `sparks-tool-suite/` | Extension source, snippets, templates, and packaging files |
| `AUDIT.md` | Original VS Code extension audit |
| `PLAN.md` | Streamlining and build plan |
| `CHANGES.md` | What changed after the audit |

## Run this extension

1. Open this folder in VS Code.
2. In `sparks-tool-suite/`, run `npm install`.
3. Press F5 (**Run Sparks Tool Suite**).

## Build

From `sparks-tool-suite/`:

```powershell
.\build.ps1
```

That writes the `.vsix` into `sparks-tool-suite/Dist/`. Install that file in VS Code. Built packages are not stored in this repository.

## License

GPL-3.0-only. See [LICENSE](LICENSE).
