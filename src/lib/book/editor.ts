/** The chapter editor: "tell AI what to change", understood from plain words. */
import type { IconName } from "@/design/icons";
import { capitalize } from "./fill";
import type { Block, BookKind, EditResult } from "./model";

/** Quick replies offered under a chapter's chat. */
export const QUICK_EDITS: { label: string; icon: IconName }[] = [
  { label: "Shorter", icon: "minus" },
  { label: "Simpler", icon: "magicpen" },
  { label: "More examples", icon: "lamp-on" },
  { label: "Add an illustration", icon: "gallery" },
];

export interface EditContext {
  source: { extraExample: Block; simplerOpening: string };
  touch: string;
  illustration: string;
  /** Narrative books ("story") never get the encouraging word to the reader. */
  kind?: BookKind;
  /** The editor just asked for the author's story: this message is that story. */
  awaitingStory?: boolean;
}

export const ASK_STORY = "I don't have your story yet. Type or dictate it here and I'll add it in your words.";

const RX = {
  shorter: /\b(shorter|shorten|cut it|trim|too long|less text|condense|tighter)\b/i,
  simpler: /\b(simpler|simple|easier|plain(er)?|clearer|less jargon)\b/i,
  examples: /\b(examples?|more detail|concrete|specific)\b/i,
  illustration: /\b(illustration|picture|image|photo|drawing|art)\b/i,
  author: /\b(my (own )?(story|words|tip|note)|grandma|grandmother|from me|from the author|my soup|personal)\b/i,
  remove:
    /\b(drop|remove|delete|cut|lose|get rid of|without)\b\s+(?:the\s+)?(?:bit|part|section|paragraph)?\s*(?:about|on)?\s*([\w'-]+)/i,
  tone: /\b(friendl(y|ier)|warm(er)?|funn(y|ier)|lighter|tone|casual|formal)\b/i,
  list: /\b(list|checklist|shopping)\b/i,
};

const WARM_NOTE = "If this feels like a lot, that's completely normal.";

const VAGUE = /^(make it )?(better|good|great|nicer|improve( it)?|fix( it)?|change( it)?|redo( it)?|again)\.?$/i;

function firstParagraphIndex(blocks: Block[]) {
  return blocks.findIndex((b) => b.type === "p");
}

export function applyEdit(blocks: Block[], request: string, ctx: EditContext): EditResult {
  const text = request.trim();
  const coach = {
    ok: false as const,
    coach: "Tell me what to change and I'll do it. For example: shorter, add an example, or a friendlier tone.",
    suggestions: ["Shorter", "More examples", "Friendlier tone"],
  };
  if (!text || VAGUE.test(text)) return coach;

  // Answering "send me your story": anything that isn't a recognisable command is the story itself, word for word.
  // A story naturally mentions "grandma" or "my words", so the author pattern doesn't count as a command here.
  const isCommand = Object.entries(RX).some(([key, rx]) => key !== "author" && rx.test(text));
  if (ctx.awaitingStory && !isCommand && text.split(/\s+/).length >= 4 && !blocks.some((b) => b.type === "author")) {
    const next = blocks.map((b) => ({ ...b })) as Block[];
    next.splice(Math.max(1, firstParagraphIndex(next) + 1), 0, { type: "author", text });
    return {
      ok: true,
      blocks: next,
      reply: "Done — your story is in, word for word, as a “From the author” note.",
      kinds: ["author", "story-added"],
    };
  }

  let next = blocks.map((b) => ({ ...b })) as Block[];
  const done: string[] = [];
  const kinds: string[] = [];

  const removeTarget = text.match(RX.remove)?.[2];
  if (removeTarget) {
    const word = removeTarget.toLowerCase().replace(/s$/, "");
    if (word.length > 2) {
      const before = next.length;
      next = next.filter(
        (b) => !(b.type === "p" && b.text.toLowerCase().includes(word)) || next.filter((x) => x.type === "p").length <= 2,
      );
      if (next.length < before) {
        done.push(`the bit about ${removeTarget} is gone`);
        kinds.push("remove");
      } else {
        done.push(`I couldn't find anything about ${removeTarget}, so nothing was removed`);
      }
    }
  }

  // No story yet: do the rest of the request, then ask for it (a combined request must not lose its other half).
  let needStory = false;
  if (RX.author.test(text)) {
    if (ctx.touch && !next.some((b) => b.type === "author")) {
      const at = Math.max(1, firstParagraphIndex(next) + 1);
      next.splice(at, 0, { type: "author", text: ctx.touch });
      done.push("your story is in as a “From the author” note");
      kinds.push("author");
    } else if (!ctx.touch) {
      needStory = true;
    }
  }

  if (RX.shorter.test(text)) {
    let pCount = 0;
    next = next.filter((b) => {
      if (b.type === "quote") return false;
      if (b.type !== "p") return true;
      pCount += 1;
      return pCount === 1 || pCount % 2 === 0;
    });
    done.push("it's shorter now, down to the essentials");
    kinds.push("shorter");
  }

  if (RX.simpler.test(text)) {
    const i = firstParagraphIndex(next);
    if (i >= 0) next[i] = { type: "p", text: ctx.source.simplerOpening };
    done.push("the opening is simpler, with shorter sentences");
    kinds.push("simpler");
  }

  // A warmer tone is its own change, not the "simpler" rewrite: a direct, encouraging word to the reader after the opening.
  if (RX.tone.test(text) && ctx.kind !== "story" && !next.some((b) => b.type === "p" && b.text.startsWith(WARM_NOTE))) {
    const i = firstParagraphIndex(next);
    next.splice(i + 1, 0, {
      type: "p",
      text: `${WARM_NOTE} Start with one small step tonight; the rest gets easier from there.`,
    });
    done.push("I added a warmer, encouraging word to the reader after the opening");
    kinds.push("tone");
  }

  const hasExample = next.some(
    (b) =>
      b.type === ctx.source.extraExample.type &&
      "text" in b &&
      "text" in ctx.source.extraExample &&
      b.text === ctx.source.extraExample.text,
  );
  if (RX.examples.test(text) && !hasExample) {
    const lastP = next.map((b) => b.type).lastIndexOf("p");
    next.splice(lastP >= 0 ? lastP : next.length, 0, ctx.source.extraExample);
    done.push("I added a concrete example");
    kinds.push("examples");
  }

  if (RX.illustration.test(text) && !next.some((b) => b.type === "image")) {
    const at = Math.max(1, firstParagraphIndex(next) + 1);
    next.splice(at, 0, { type: "image", src: ctx.illustration, alt: "Illustration for this chapter" });
    done.push("there's an illustration after the opening");
    kinds.push("illustration");
  }

  if (RX.list.test(text) && !kinds.includes("list")) {
    const existing = next.find((b): b is Extract<Block, { type: "list" }> => b.type === "list");
    if (existing) {
      next.push({ type: "h", text: "Quick checklist" }, { type: "list", items: existing.items });
      done.push("a short checklist closes the chapter");
      kinds.push("list");
    }
  }

  if (!kinds.length) {
    if (needStory) return { ok: false, coach: ASK_STORY, suggestions: ["Shorter", "More examples"] };
    if (done.length) return { ok: false, coach: capitalize(done.join("; ")) + ".", suggestions: ["Shorter", "More examples"] };
    const asked = text.length > 60 ? text.slice(0, 57).trimEnd() + "…" : text;
    return {
      ok: false,
      coach: `I can't do “${asked}” in this prototype yet. Closest options: make it shorter or simpler, add an example or a checklist, add your own story or an illustration.`,
      suggestions: ["Shorter", "Simpler", "More examples"],
    };
  }

  const tail = needStory ? " Send me your story and I'll add it too." : "";
  return { ok: true, blocks: next, reply: `Done — ${done.join(", and ")}.${tail}`, kinds };
}
