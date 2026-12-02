import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { DUR, EASE_OUT } from "@/design/motion";
import { cn } from "@/lib/cn";
import { color, cssVar, type ColorToken } from "@/design/tokens";

// The :root block of globals.css: every custom property, with var() references resolved to their final value.
const css = readFileSync(new URL("../../src/app/globals.css", import.meta.url), "utf8");
const root = css.slice(css.indexOf("\n:root {"), css.indexOf("\n@theme inline {"));
const vars = new Map(
  [...root.matchAll(/--([a-z0-9-]+):\s*([^;]+);/g)].map(([, name = "", value = ""]): [string, string] => [
    `--${name}`,
    value.trim(),
  ]),
);

function resolve(name: string, seen = new Set<string>()): string {
  const value = vars.get(name);
  if (value === undefined) throw new Error(`${name} is not defined in globals.css :root`);
  if (seen.has(name)) throw new Error(`${name} refers to itself`);
  const ref = value.match(/^var\((--[a-z0-9-]+)\)$/)?.[1];
  return ref ? resolve(ref, seen.add(name)) : value.toLowerCase();
}

describe("design tokens: src/design/tokens.ts mirrors globals.css", () => {
  it("found the CSS tokens", () => {
    expect(vars.size).toBeGreaterThan(50);
  });

  it.each(Object.keys(color) as ColorToken[])("%s equals its CSS variable", (token) => {
    expect(resolve(cssVar(token)), `${token} ↔ ${cssVar(token)}`).toBe(color[token]);
  });

  it("every solid semantic colour in globals.css is in tokens.ts, so nothing is missing from the PDF or /system", () => {
    const semantic = [...vars.keys()].filter((k) => /^--(bg|tint|text|border|icon|focus)-/.test(k));
    const solid = semantic.filter((k) => resolve(k).startsWith("#"));
    const mirrored = new Set((Object.keys(color) as ColorToken[]).map(cssVar));
    expect(solid.filter((k) => !mirrored.has(k))).toEqual([]);
  });

  it("motion.ts uses the same durations and curve as the CSS", () => {
    for (const [name, seconds] of Object.entries(DUR)) expect(resolve(`--dur-${name}`)).toBe(`${seconds * 1000}ms`);
    expect(resolve("--ease-out")).toBe(`cubic-bezier(${EASE_OUT.join(", ")})`);
  });
});

describe("type scale: cn() knows every text-* size in @theme", () => {
  // If tailwind-merge doesn't know a size, it takes it for a colour and drops `text-ink` (or the size).
  const theme = css.slice(css.indexOf("\n@theme inline {"));
  const sizes = [...theme.matchAll(/--text-([a-z0-9-]+):/g)].flatMap(([, name]) => (name && !name.includes("--") ? [name] : []));

  it.each(sizes)("text-%s survives next to a text colour", (size) => {
    expect(cn("text-ink", `text-${size}`)).toBe(`text-ink text-${size}`);
  });
});
