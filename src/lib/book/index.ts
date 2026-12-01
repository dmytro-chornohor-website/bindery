/**
 * The book domain and the simulated "AI". Pure functions only — no React, no timers, no storage — so
 * everything here is unit-tested. Real product: these calls would go to a language model. The prototype
 * uses fully written books (src/content/books) and fills the user's own words into them.
 */
export * from "./model";
export * from "./limits";
export * from "./kind";
export * from "./fill";
export * from "./outline";
export * from "./pages";
export * from "./blocks";
export * from "./covers";
export * from "./editor";
export * from "./cover-editor";
