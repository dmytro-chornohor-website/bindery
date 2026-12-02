/**
 * Guards for things the code relies on but the type system can't see — a catalog that is never empty,
 * an id that was just looked up. They throw with a message instead of letting `undefined` travel on,
 * so a broken invariant fails loudly where it breaks. Never use them for user input or data that may
 * legitimately be missing: handle that with an early return.
 */

export function invariant(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(`Invariant failed: ${message}`);
}

/** The value, or a thrown error saying what was missing. */
export function must<T>(value: T | null | undefined, message: string): T {
  invariant(value !== undefined && value !== null, message);
  return value;
}

/** Item `i` of a non-empty list, wrapping around past its end (also for negative `i`). */
export function cycle<T>(items: readonly T[], i: number): T {
  invariant(items.length > 0, "cycle() needs a non-empty list");
  return items[((i % items.length) + items.length) % items.length] as T;
}
