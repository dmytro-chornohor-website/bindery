/** "Describe your cover": brighter, darker, title size, a different design. */
import type { CoverEdit, CoverSettings } from "./model";

/** Quick replies offered under the cover chat. */
export const COVER_QUICK_EDITS = ["Brighter", "Darker", "Bigger title", "Different picture"] as const;

export function applyCoverEdit(c: CoverSettings, request: string, variantCount: number): CoverEdit {
  const t = request.toLowerCase();
  const next = { ...c };
  const done: string[] = [];
  if (/\b(bright|lighter|light|sunn)/.test(t)) {
    next.brightness = Math.min(2, c.brightness + 1);
    done.push("brighter light");
  }
  if (/\b(dark|moodier|night)/.test(t)) {
    next.brightness = Math.max(-2, c.brightness - 1);
    done.push("a darker mood");
  }
  if (/\b(bigger|larger|bold(er)?)\b.*\btitle|\btitle\b.*\b(bigger|larger)/.test(t) || /bigger title/.test(t)) {
    next.titleScale = Math.min(1.36, +(c.titleScale + 0.12).toFixed(2));
    done.push("a larger title");
  }
  if (/\b(smaller|subtle)\b/.test(t)) {
    next.titleScale = Math.max(0.76, +(c.titleScale - 0.12).toFixed(2));
    done.push("a smaller title");
  }
  if (/\b(different|another|other|new|change)\b.*\b(picture|image|cover|design|look)\b|different picture/.test(t)) {
    next.variant = (c.variant + 1) % variantCount;
    done.push("a different design");
  }
  if (!done.length) {
    return {
      ok: false,
      coach: "I can make it brighter or darker, change the title size, or try a different design. What would you like?",
    };
  }
  return { ok: true, next, reply: `Done — ${done.join(" and ")}. It's selected on the left.` };
}
