const QUOTE_CYCLE = ['"', "'", "`"] as const;

export type QuoteChar = (typeof QUOTE_CYCLE)[number];

export interface QuoteRange {
  start: number;
  end: number;
  quote: QuoteChar;
}

function isEscaped(text: string, index: number): boolean {
  let slashes = 0;
  for (let i = index - 1; i >= 0 && text[i] === "\\"; i--) {
    slashes++;
  }
  return slashes % 2 === 1;
}

function nearestQuote(line: string, quote: QuoteChar, from: number, direction: -1 | 1): number {
  for (let i = from; i >= 0 && i < line.length; i += direction) {
    if (line[i] === quote && !isEscaped(line, i)) {
      return i;
    }
  }
  return -1;
}

/** Find the innermost quoted span on a line that contains `column`. */
export function findQuotedSpan(line: string, column: number): QuoteRange | null {
  const clamped = Math.max(0, Math.min(column, line.length));
  const spans: QuoteRange[] = [];

  for (const quote of QUOTE_CYCLE) {
    const leftFrom = clamped < line.length && line[clamped] === quote ? clamped : clamped - 1;
    const rightFrom = clamped < line.length && line[clamped] === quote ? clamped : clamped;
    const start = nearestQuote(line, quote, leftFrom, -1);
    const endQuote = nearestQuote(line, quote, rightFrom, 1);
    if (start !== -1 && endQuote !== -1 && endQuote > start && clamped >= start && clamped <= endQuote + 1) {
      spans.push({ start, end: endQuote + 1, quote });
    }
  }

  if (spans.length === 0) {
    return null;
  }
  spans.sort((a, b) => a.end - a.start - (b.end - b.start));
  return spans[0];
}

export function nextQuote(quote: string): QuoteChar | undefined {
  const index = QUOTE_CYCLE.indexOf(quote as QuoteChar);
  if (index === -1) {
    return undefined;
  }
  return QUOTE_CYCLE[(index + 1) % QUOTE_CYCLE.length];
}

export function retargetQuotes(text: string, from: string, to: string): string {
  let inner = text;
  if (text.length >= 2 && text[0] === from && text[text.length - 1] === from) {
    inner = text.slice(1, -1);
  }

  let out = "";
  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i];
    if (ch === "\\" && i + 1 < inner.length && inner[i + 1] === from) {
      out += from;
      i++;
      continue;
    }
    if (ch === to && !isEscaped(inner, i)) {
      out += "\\" + to;
      continue;
    }
    out += ch;
  }
  return to + out + to;
}

export function wrapWithQuotes(text: string, quote: QuoteChar = '"'): string {
  return retargetQuotes(text, "", quote);
}

export function stripJsonc(source: string): { text: string; strippedComments: boolean } {
  let out = "";
  let i = 0;
  let strippedComments = false;
  let inString = false;
  let quote = "";

  while (i < source.length) {
    const ch = source[i];
    const next = source[i + 1];

    if (inString) {
      out += ch;
      if (ch === "\\" && i + 1 < source.length) {
        out += source[i + 1];
        i += 2;
        continue;
      }
      if (ch === quote) {
        inString = false;
      }
      i++;
      continue;
    }

    if (ch === '"' || ch === "'") {
      inString = true;
      quote = ch;
      out += ch;
      i++;
      continue;
    }

    if (ch === "/" && next === "/") {
      strippedComments = true;
      i += 2;
      while (i < source.length && source[i] !== "\n") {
        i++;
      }
      continue;
    }

    if (ch === "/" && next === "*") {
      strippedComments = true;
      i += 2;
      while (i < source.length && !(source[i] === "*" && source[i + 1] === "/")) {
        i++;
      }
      i += 2;
      continue;
    }

    out += ch;
    i++;
  }

  const withoutTrailingCommas = out.replace(/,(\s*[}\]])/g, "$1");
  return { text: withoutTrailingCommas, strippedComments: strippedComments || withoutTrailingCommas !== out };
}

export function sortDeep(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(sortDeep);
  }
  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    return Object.keys(record)
      .sort((a, b) => a.localeCompare(b))
      .reduce<Record<string, unknown>>((acc, key) => {
        acc[key] = sortDeep(record[key]);
        return acc;
      }, {});
  }
  return value;
}

export function parseJsonOrJsonc(source: string): { value: unknown; usedJsonc: boolean } {
  try {
    return { value: JSON.parse(source), usedJsonc: false };
  } catch (strictError) {
    const stripped = stripJsonc(source);
    try {
      return { value: JSON.parse(stripped.text), usedJsonc: true };
    } catch {
      throw strictError;
    }
  }
}

function inStringMask(line: string): boolean[] {
  const mask = new Array<boolean>(line.length).fill(false);
  let quote: string | null = null;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quote) {
      mask[i] = true;
      if (ch === "\\" && i + 1 < line.length) {
        mask[i + 1] = true;
        i++;
        continue;
      }
      if (ch === quote) {
        quote = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      quote = ch;
      mask[i] = true;
    }
  }
  return mask;
}

export function findAlignToken(
  line: string,
  tokens: string[]
): { index: number; token: string } | null {
  const ordered = [...tokens].filter(Boolean).sort((a, b) => b.length - a.length);
  const masked = inStringMask(line);
  for (let i = 0; i < line.length; i++) {
    if (masked[i]) {
      continue;
    }
    for (const token of ordered) {
      if (line.startsWith(token, i)) {
        const inside = token.split("").some((_, offset) => masked[i + offset]);
        if (!inside) {
          return { index: i, token };
        }
      }
    }
  }
  return null;
}

export function alignLines(lines: string[], tokens: string[]): string[] {
  const found = lines.map((line) => findAlignToken(line, tokens));
  const result = [...lines];
  let i = 0;
  while (i < lines.length) {
    const current = found[i];
    if (!current) {
      i++;
      continue;
    }
    let j = i + 1;
    while (j < lines.length && found[j]?.token === current.token) {
      j++;
    }
    const group = found.slice(i, j);
    const maxLeft = Math.max(
      ...group.map((item, offset) => lines[i + offset].slice(0, item!.index).replace(/\s+$/, "").length)
    );
    for (let k = i; k < j; k++) {
      const item = found[k]!;
      const left = lines[k].slice(0, item.index).replace(/\s+$/, "");
      const right = lines[k].slice(item.index);
      const pad = Math.max(1, maxLeft - left.length + 1);
      result[k] = left + " ".repeat(pad) + right.replace(/^\s+/, "");
    }
    i = j;
  }
  return result;
}

export function parseFilterPattern(input: string): { source: string; flags: string } {
  const trimmed = input.trim();
  const wrapped = trimmed.match(/^\/(.+)\/([gimsuy]*)$/);
  if (wrapped) {
    return { source: wrapped[1], flags: wrapped[2] };
  }
  return { source: trimmed, flags: "" };
}

export function compileFilter(input: string): RegExp {
  const { source, flags } = parseFilterPattern(input);
  return new RegExp(source, flags.replace(/g/g, ""));
}

export function filterDocumentLines(text: string, regex: RegExp, keepMatches: boolean): string {
  const newline = text.includes("\r\n") ? "\r\n" : "\n";
  const lines = text.split(/\r?\n/);
  const kept = lines.filter((line) => (keepMatches ? regex.test(line) : !regex.test(line)));
  return kept.join(newline);
}

export function trimTrailingWhitespace(text: string): string {
  return text.replace(/[ \t]+$/gm, "");
}

export function powershellSingleQuote(value: string): string {
  return `'${value.replace(/'/g, "''")}'`;
}

export function cmdQuote(value: string): string {
  return `"${value.replace(/"/g, '\\"')}"`;
}

export type RunnableKind = "exe" | "bat" | "ps1" | "py" | "unsupported";

export function runnableKind(filePath: string): RunnableKind {
  const ext = filePath.toLowerCase().split(".").pop() ?? "";
  if (ext === "exe") return "exe";
  if (ext === "bat" || ext === "cmd") return "bat";
  if (ext === "ps1") return "ps1";
  if (ext === "py") return "py";
  return "unsupported";
}

export function buildRunCommand(filePath: string, shellPath: string): string | null {
  const kind = runnableKind(filePath);
  if (kind === "unsupported") {
    return null;
  }
  const shell = shellPath.toLowerCase();
  const powershell = shell.includes("powershell") || shell.includes("pwsh");

  if (powershell) {
    const quoted = powershellSingleQuote(filePath);
    if (kind === "exe" || kind === "ps1") {
      return `& ${quoted}`;
    }
    if (kind === "bat") {
      return `cmd.exe /c ${quoted}`;
    }
    return `python ${quoted}`;
  }

  const quoted = cmdQuote(filePath);
  if (kind === "exe") {
    return quoted;
  }
  if (kind === "bat") {
    return `cmd.exe /c ${quoted}`;
  }
  if (kind === "ps1") {
    return `powershell.exe -NoProfile -File ${quoted}`;
  }
  return `python ${quoted}`;
}

export function sortLines(text: string, unique: boolean): string {
  const newline = text.includes("\r\n") ? "\r\n" : "\n";
  const endsWithNewline = /\r?\n$/.test(text);
  const lines = text.split(/\r?\n/);
  if (endsWithNewline) {
    lines.pop();
  }
  const sorted = [...lines].sort((a, b) => a.localeCompare(b));
  const result = unique ? [...new Set(sorted)] : sorted;
  return result.join(newline) + (endsWithNewline ? newline : "");
}

export function uniqueLines(text: string): string {
  const newline = text.includes("\r\n") ? "\r\n" : "\n";
  const endsWithNewline = /\r?\n$/.test(text);
  const lines = text.split(/\r?\n/);
  if (endsWithNewline) {
    lines.pop();
  }
  const seen = new Set<string>();
  const kept: string[] = [];
  for (const line of lines) {
    if (!seen.has(line)) {
      seen.add(line);
      kept.push(line);
    }
  }
  return kept.join(newline) + (endsWithNewline ? newline : "");
}

export function reverseLines(text: string): string {
  const newline = text.includes("\r\n") ? "\r\n" : "\n";
  const endsWithNewline = /\r?\n$/.test(text);
  const lines = text.split(/\r?\n/);
  if (endsWithNewline) {
    lines.pop();
  }
  return lines.reverse().join(newline) + (endsWithNewline ? newline : "");
}

export function toggleMarkdownCheckboxLine(line: string): string {
  return line.replace(/^(\s*(?:[-*+]|\d+[.)])\s+)\[([ xX])\]/, (_match, prefix: string, mark: string) => {
    return `${prefix}[${mark === " " ? "x" : " "}]`;
  });
}

export interface RegexMatchHit {
  line: number;
  column: number;
  text: string;
}

export function findRegexMatches(text: string, regex: RegExp, limit = 500): RegexMatchHit[] {
  const flags = regex.flags.includes("g") ? regex.flags : `${regex.flags}g`;
  const global = new RegExp(regex.source, flags);
  const hits: RegexMatchHit[] = [];
  const lines = text.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    global.lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = global.exec(lines[i])) !== null) {
      hits.push({ line: i + 1, column: match.index + 1, text: match[0] });
      if (match[0] === "") {
        global.lastIndex++;
      }
      if (hits.length >= limit) {
        return hits;
      }
    }
  }
  return hits;
}

export function timestampName(date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return [
    date.getFullYear(),
    pad(date.getMonth() + 1),
    pad(date.getDate()),
    "-",
    pad(date.getHours()),
    pad(date.getMinutes()),
    pad(date.getSeconds())
  ].join("");
}
