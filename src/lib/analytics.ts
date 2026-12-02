/**
 * Product analytics events (see docs/product-strategy.md → metrics).
 * In the prototype events go to the console and window.dataLayer; a real build would send them to an analytics tool.
 */
export type AnalyticsEvent =
  | "welcome_viewed"
  | "start_clicked"
  | "draft_resumed"
  | "draft_deleted"
  | "book_details_edited"
  | "book_listened"
  | "step_completed"
  | "demo_idea_typed"
  | "genre_overridden"
  | "touch_dictation_started"
  | "outline_edited"
  | "writing_started"
  | "cover_selected"
  | "chapter_ready"
  | "chapter_failed"
  | "chapter_retried"
  | "edit_requested"
  | "edit_kept"
  | "edit_reverted"
  | "chapter_rated"
  | "style_changed"
  | "finish_blocked"
  | "book_finished"
  | "pdf_downloaded"
  | "pdf_failed"
  | "link_copied"
  | "shared_book_opened";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function track(event: AnalyticsEvent, props: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const payload = { event, ...props, at: new Date().toISOString() };
  (window.dataLayer ??= []).push(payload);
  console.info("[analytics]", event, props);
}
