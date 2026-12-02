import { readFileSync } from "node:fs";
import path from "node:path";

/**
 * Reads the design tokens straight from globals.css when /system is built (the page is static), so the
 * style guide lists exactly what the code defines — a new token shows up here without touching this page.
 * Server only: it reads the file system.
 */
const css = readFileSync(path.join(process.cwd(), "src/app/globals.css"), "utf8");
const rootBlock = css.slice(css.indexOf("\n:root {"), css.indexOf("\n@theme inline {"));
const themeBlock = css.slice(css.indexOf("\n@theme inline {"), css.indexOf("\n@layer base {"));

const declarations = (block: string) =>
  [...block.matchAll(/--([a-z0-9-]+):\s*([^;]+);/g)].flatMap(([, name, value]) =>
    name && value ? [{ name, value: value.trim().replace(/\s+/g, " ") }] : [],
  );

const root = new Map(declarations(rootBlock).map((d): [string, string] => [d.name, d.value]));
const theme = declarations(themeBlock);

/** A :root token's own value (one level, e.g. "var(--sky-50)" or "140ms"). */
export const rootValue = (name: string) => root.get(name) ?? "";

/** Root tokens whose name starts with a prefix, in source order. */
export const rootTokens = (prefix: string) =>
  [...root.entries()].filter(([name]) => name.startsWith(prefix)).map(([name, value]) => ({ name, value }));

/** The Tailwind colour name for a semantic token: "--text-secondary" → "ink-2" (from `--color-ink-2: var(--text-secondary)`). */
export function utilityColor(token: string) {
  const hit = theme.find((d) => d.name.startsWith("color-") && d.value === `var(--${token})`);
  return hit?.name.slice("color-".length);
}

export interface TypeToken {
  name: string;
  size: string;
  lineHeight?: string;
  letterSpacing?: string;
}

/** Every text-* size in @theme, with its line height and letter spacing. */
export const typeScale: TypeToken[] = theme
  .filter((d) => d.name.startsWith("text-") && !d.name.includes("--"))
  .map((d) => {
    const name = d.name.slice("text-".length);
    const sub = (key: string) => theme.find((t) => t.name === `text-${name}--${key}`)?.value;
    return { name, size: d.value, lineHeight: sub("line-height"), letterSpacing: sub("letter-spacing") };
  });
