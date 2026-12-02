import { describe, expect, it } from "vitest";
import { cycle, invariant, must } from "@/lib/invariant";

describe("invariant helpers", () => {
  it("invariant throws with the message only when the condition fails", () => {
    expect(() => invariant(true, "fine")).not.toThrow();
    expect(() => invariant(0, "no chapters")).toThrow("Invariant failed: no chapters");
  });

  it("must keeps falsy values that exist, and rejects null and undefined", () => {
    expect(must(0, "zero")).toBe(0);
    expect(must("", "empty")).toBe("");
    expect(() => must(undefined, "the first chapter")).toThrow("the first chapter");
    expect(() => must(null, "a cover")).toThrow("a cover");
  });

  it("cycle wraps around both ends and refuses an empty list", () => {
    const list = ["a", "b", "c"];
    expect([0, 1, 2, 3, 7].map((i) => cycle(list, i))).toEqual(["a", "b", "c", "a", "b"]);
    expect(cycle(list, -1)).toBe("c");
    expect(() => cycle([], 0)).toThrow();
  });
});
