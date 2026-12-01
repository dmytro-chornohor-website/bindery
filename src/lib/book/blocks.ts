import type { Block, BookStyle } from "./model";

/** Rich = everything; Classic = text with chapter art; Plain = just the text (the author's own words always stay). */
export function shows(block: Block, style: BookStyle) {
  if (style === "rich") return true;
  if (style === "classic") return block.type !== "tip" && block.type !== "quote";
  return block.type === "p" || block.type === "h" || block.type === "list" || block.type === "author";
}
