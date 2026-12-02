/**
 * The value, or a failure that says what was missing. Tests use it instead of `!`: a non-null assertion
 * only hides the `undefined`, which then fails later with a vaguer "cannot read properties of undefined".
 */
export function required<T>(value: T | null | undefined, what = "value"): T {
  if (value === undefined || value === null) throw new Error(`Expected ${what} to be present`);
  return value;
}
